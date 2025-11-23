export interface ResponseBody<T = any> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T | null;
}