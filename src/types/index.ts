// 공통 타입 정의

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
}

// 필요에 따라 추가 타입 정의
