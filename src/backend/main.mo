import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import OutCall "http-outcalls/outcall";
import Stripe "stripe/stripe";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Order "mo:core/Order";

actor {
  // User System
  let accessControlState = AccessControl.initState();
  include MixinStorage();
  include MixinAuthorization(accessControlState);

  // Types
  public type VideoProjectId = Text;
  public type ReferralCode = Text;

  type VideoTemplate = {
    #youtube;
    #shorts;
    #reels;
    #vlog;
    #podcast;
    #gaming;
  };

  type ProjectStatus = { #uploading; #processing; #completed; #failed };

  type ProcessingStage = { #upload; #analyze; #edit; #render; #done };

  type VideoMetadata = {
    script : Text;
    hashtags : Text;
    suggestions : Text;
    suggestedTitle : Text;
    postingTime : Int;
  };

  type VideoProject = {
    id : VideoProjectId;
    user : Principal;
    title : Text;
    status : ProjectStatus;
    blob : Text;
    outputBlob : ?Text;
    thumbnailBlob : ?Text;
    template : VideoTemplate;
    created : Time.Time;
    updated : Time.Time;
    duration : Nat;
    aiFeatures : {
      subtitles : Bool;
      voiceGen : Bool;
      music : Bool;
      effects : Bool;
      viralOpt : Bool;
    };
    processingStage : ProcessingStage;
    progressPercent : Nat;
    metadata : ?VideoMetadata;
  };

  type SubscriptionPlan = {
    id : Text;
    name : Text;
    price : Nat;
    credits : Nat;
    features : [Text];
  };

  type SubscriptionStatus = { #active; #cancelled; #expired };

  type UserSubscription = {
    principal : Principal;
    plan : Text;
    status : SubscriptionStatus;
    credits : Nat;
    renewal : Time.Time;
  };

  type Referral = {
    code : ReferralCode;
    user : Principal;
    usageCount : Nat;
    reward : Nat;
  };

  type VideoProjectSummary = {
    id : VideoProjectId;
    title : Text;
    status : ProjectStatus;
    template : VideoTemplate;
    created : Time.Time;
    duration : Nat;
    progressPercent : Nat;
  };

  type UserProfile = {
    name : Text;
    email : Text;
  };

  type AdminStats = {
    totalUsers : Nat;
    activeSubscriptions : Nat;
    totalRevenue : Nat;
    processingJobs : Nat;
    completedVideos : Nat;
  };

  // State
  let projects = Map.empty<VideoProjectId, VideoProject>();
  let plans = Map.empty<Text, SubscriptionPlan>();
  let userSubs = Map.empty<Principal, UserSubscription>();
  let referrals = Map.empty<ReferralCode, Referral>();
  var stripeConfig : ?Stripe.StripeConfiguration = null;

  // Modules for Comparison
  module VideoProject {
    public func compare(p1 : VideoProject, p2 : VideoProject) : Order.Order {
      Text.compare(p1.id, p2.id);
    };
  };

  module SubscriptionPlan {
    public func compare(s1 : SubscriptionPlan, s2 : SubscriptionPlan) : Order.Order {
      Text.compare(s1.id, s2.id);
    };
  };

  module UserSubscription {
    public func compare(u1 : UserSubscription, u2 : UserSubscription) : Order.Order {
      Text.compare(u1.plan, u2.plan);
    };
  };

  module Referral {
    public func compare(r1 : Referral, r2 : Referral) : Order.Order {
      Text.compare(r1.code, r2.code);
    };
  };

  // Video Project Management
  public shared ({ caller }) func createProject(title : Text, blobId : Text, template : VideoTemplate) : async VideoProjectId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create projects");
    };
    let id = title # blobId;
    let project : VideoProject = {
      id;
      user = caller;
      title;
      status = #uploading;
      blob = blobId;
      outputBlob = null;
      thumbnailBlob = null;
      template;
      created = Time.now();
      updated = Time.now();
      duration = 0;
      aiFeatures = {
        subtitles = false;
        voiceGen = false;
        music = false;
        effects = false;
        viralOpt = false;
      };
      processingStage = #upload;
      progressPercent = 0;
      metadata = null;
    };
    projects.add(id, project);
    id;
  };

  public query ({ caller }) func getUserProjects(user : Principal) : async [VideoProject] {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own projects");
    };
    projects.values().filter(func(p) { p.user == user }).toArray();
  };

  public shared ({ caller }) func deleteProject(id : VideoProjectId) : async Bool {
    if (not projects.containsKey(id)) { return false };
    switch (projects.get(id)) {
      case (null) { false };
      case (?project) {
        if (project.user != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only delete your own projects");
        };
        projects.remove(id);
        true;
      };
    };
  };

  public shared ({ caller }) func setProjectOutput(id : VideoProjectId, output : Text, thumbnail : Text, metadata : VideoMetadata) : async () {
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project not found") };
      case (?project) {
        if (project.user != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only update your own projects");
        };
        let updatedProject = {
          id = project.id;
          user = project.user;
          title = project.title;
          status = #completed;
          blob = project.blob;
          outputBlob = ?output;
          thumbnailBlob = ?thumbnail;
          template = project.template;
          created = project.created;
          updated = Time.now();
          duration = project.duration;
          aiFeatures = project.aiFeatures;
          processingStage = #done;
          progressPercent = 100;
          metadata = ?metadata;
        };
        projects.add(id, updatedProject);
      };
    };
  };

  public shared ({ caller }) func updateProjectStatus(id : VideoProjectId, status : ProjectStatus, stage : ProcessingStage, progress : Nat) : async () {
    switch (projects.get(id)) {
      case (null) { Runtime.trap("Project not found") };
      case (?project) {
        if (project.user != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only update your own projects");
        };
        let updatedProject = {
          id = project.id;
          user = project.user;
          title = project.title;
          status;
          blob = project.blob;
          outputBlob = project.outputBlob;
          thumbnailBlob = project.thumbnailBlob;
          template = project.template;
          created = project.created;
          updated = Time.now();
          duration = project.duration;
          aiFeatures = project.aiFeatures;
          processingStage = stage;
          progressPercent = progress;
          metadata = project.metadata;
        };
        projects.add(id, updatedProject);
      };
    };
  };

  // Subscription Management
  public query ({ caller }) func getSubscriptionPlans() : async [SubscriptionPlan] {
    plans.values().toArray();
  };

  public shared ({ caller }) func useCredits(amount : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can use credits");
    };
    switch (userSubs.get(caller)) {
      case (null) { false };
      case (?sub) {
        if (sub.credits >= amount) {
          let updatedSub = {
            principal = sub.principal;
            plan = sub.plan;
            status = sub.status;
            credits = sub.credits - amount;
            renewal = sub.renewal;
          };
          userSubs.add(caller, updatedSub);
          true;
        } else {
          false;
        };
      };
    };
  };

  // Referral System
  public shared ({ caller }) func generateReferralCode() : async ReferralCode {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can generate referral codes");
    };
    let codeSeed = caller.toText() # Time.now().toText();
    let code = "R" # codeSeed;
    let referral : Referral = {
      code;
      user = caller;
      usageCount = 0;
      reward = 10;
    };
    referrals.add(code, referral);
    code;
  };

  public shared ({ caller }) func applyReferralCode(code : ReferralCode) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can apply referral codes");
    };
    switch (referrals.get(code)) {
      case (null) { false };
      case (?referral) {
        let updatedReferral = {
          code = referral.code;
          user = referral.user;
          usageCount = referral.usageCount + 1;
          reward = referral.reward;
        };
        referrals.add(code, updatedReferral);
        true;
      };
    };
  };

  // Admin Functions
  public query ({ caller }) func getAdminStats() : async AdminStats {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view stats");
    };
    let totalUsers = 0;
    let activeSubscriptions = 0;
    let processingJobs = projects.values().filter(func(p) {
      p.status == #processing or p.status == #uploading
    }).toArray().size();
    let completedVideos = projects.values().filter(func(p) {
      p.status == #completed
    }).toArray().size();
    {
      totalUsers;
      activeSubscriptions;
      totalRevenue = 0;
      processingJobs;
      completedVideos;
    };
  };

  public query ({ caller }) func getProcessingQueue() : async [VideoProject] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view processing queue");
    };
    projects.values().filter(func(p) { p.status == #processing or p.status == #uploading }).toArray();
  };

  public shared ({ caller }) func updateUserRole(user : Principal, role : AccessControl.UserRole) : async () {
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  // HTTP Outcall Transformation
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Stripe Integration
  public query func isStripeConfigured() : async Bool {
    stripeConfig != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    stripeConfig := ?config;
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?config) { await Stripe.getSessionStatus(config, sessionId, transform) };
    };
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?config) {
        await Stripe.createCheckoutSession(config, caller, items, successUrl, cancelUrl, transform);
      };
    };
  };
};
