export class ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  error?: any;

  constructor(success: boolean, message: string, data?: T, error?: any) {
    this.success = success;
    this.message = message;
    this.data = data;
    this.error = error;
  }

  static success<T>(data: T, message = 'Operation successful'): ApiResponse<T> {
    return new ApiResponse(true, message, data);
  }

  static error<T = any>(message: string, error?: any): ApiResponse<T> {
    return new ApiResponse<T>(false, message, undefined, error);
  }
}
