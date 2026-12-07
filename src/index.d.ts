export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestTaxPaymentHistoryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회 연수(1~10, 기본 1) */
	years?: number;
	/** corporate 또는 personal */
	business_type?: string;
	/** certificate 또는 simple */
	auth_type?: string;
	/** 등록한 인증서 식별자 */
	certificate_id?: string;
}
/** 납세·납부 이력 조회 요청 */
export function requestTaxPaymentHistory(input: RequestTaxPaymentHistoryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetTaxPaymentHistoryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 납세·납부 이력 결과 조회 */
export function getTaxPaymentHistory(input: GetTaxPaymentHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForTaxPaymentHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestTaxPaymentHistory(input: RequestTaxPaymentHistoryInput, options?: ApickOptions): Promise<ApickResponse>;
	getTaxPaymentHistory(input: GetTaxPaymentHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForTaxPaymentHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestTaxPaymentHistory;
export default main;
