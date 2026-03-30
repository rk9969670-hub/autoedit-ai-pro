import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Time = bigint;
export type VideoProjectId = string;
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface AdminStats {
    completedVideos: bigint;
    processingJobs: bigint;
    totalUsers: bigint;
    totalRevenue: bigint;
    activeSubscriptions: bigint;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface SubscriptionPlan {
    id: string;
    features: Array<string>;
    credits: bigint;
    name: string;
    price: bigint;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface VideoMetadata {
    suggestions: string;
    hashtags: string;
    suggestedTitle: string;
    script: string;
    postingTime: bigint;
}
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface VideoProject {
    id: VideoProjectId;
    status: ProjectStatus;
    title: string;
    created: Time;
    duration: bigint;
    processingStage: ProcessingStage;
    metadata?: VideoMetadata;
    blob: string;
    user: Principal;
    aiFeatures: {
        music: boolean;
        viralOpt: boolean;
        effects: boolean;
        voiceGen: boolean;
        subtitles: boolean;
    };
    thumbnailBlob?: string;
    progressPercent: bigint;
    updated: Time;
    outputBlob?: string;
    template: VideoTemplate;
}
export type ReferralCode = string;
export enum ProcessingStage {
    render = "render",
    done = "done",
    edit = "edit",
    upload = "upload",
    analyze = "analyze"
}
export enum ProjectStatus {
    completed = "completed",
    uploading = "uploading",
    processing = "processing",
    failed = "failed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum VideoTemplate {
    shorts = "shorts",
    vlog = "vlog",
    gaming = "gaming",
    podcast = "podcast",
    youtube = "youtube",
    reels = "reels"
}
export interface backendInterface {
    applyReferralCode(code: ReferralCode): Promise<boolean>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createProject(title: string, blobId: string, template: VideoTemplate): Promise<VideoProjectId>;
    deleteProject(id: VideoProjectId): Promise<boolean>;
    generateReferralCode(): Promise<ReferralCode>;
    getAdminStats(): Promise<AdminStats>;
    getCallerUserRole(): Promise<UserRole>;
    getProcessingQueue(): Promise<Array<VideoProject>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getSubscriptionPlans(): Promise<Array<SubscriptionPlan>>;
    getUserProjects(user: Principal): Promise<Array<VideoProject>>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    setProjectOutput(id: VideoProjectId, output: string, thumbnail: string, metadata: VideoMetadata): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateProjectStatus(id: VideoProjectId, status: ProjectStatus, stage: ProcessingStage, progress: bigint): Promise<void>;
    updateUserRole(user: Principal, role: UserRole): Promise<void>;
    useCredits(amount: bigint): Promise<boolean>;
}
