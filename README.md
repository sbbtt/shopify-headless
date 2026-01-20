# Shopify Headless Commerce

> Shopify의 안정적인 백엔드와 Next.js의 빠른 프론트엔드를 결합한 모던 헤드리스 이커머스 솔루션

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ 주요 기능

- 🛍️ **Shopify Storefront API** 연동
- 🔐 **Supabase 인증** (이메일/비밀번호)
- 🛒 **완전한 장바구니 기능** (Zustand + LocalStorage)
- 🎨 **Vercel Commerce 스타일** UI/UX
- 📱 **완벽한 반응형** 디자인
- ⚡ **Next.js 16 App Router** + Server Components
- 🎯 **TypeScript** 완벽 지원
- 🔄 **실시간 재고 관리**

## 🚀 기술 스택

### Frontend
- **Framework**: Next.js 16.1.4 (App Router)
- **Language**: TypeScript 5.9.3
- **Styling**: Tailwind CSS 3.4.19
- **UI Components**: shadcn/ui + Lucide React
- **State Management**: Zustand 5.0.10 (persist middleware)
- **Data Fetching**: TanStack Query 5.90.19

### Backend & Services
- **Commerce**: Shopify Storefront API
- **Auth & Database**: Supabase 2.90.1
- **Package Manager**: pnpm 10.28.1

## 🚢 배포

### Vercel 원클릭 배포

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/sbbtt/shopify-headless)

1. 위 버튼을 클릭하여 Vercel에 프로젝트 import
2. 환경 변수 설정:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN`
   - `SHOPIFY_STOREFRONT_ACCESS_TOKEN`
3. Deploy 클릭!

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── auth/              # 인증 페이지
│   ├── product/[handle]/  # 상품 상세
│   └── page.tsx           # 홈페이지
├── components/
│   ├── auth/              # 인증 컴포넌트
│   ├── cart/              # 장바구니
│   ├── error/             # 에러 UI
│   ├── layout/            # 레이아웃 (Header, Footer)
│   ├── product/           # 상품 관련
│   └── ui/                # shadcn/ui 컴포넌트
├── lib/
│   ├── shopify/           # Shopify API 클라이언트
│   ├── supabase/          # Supabase 클라이언트
│   └── validations/       # Zod 스키마
├── store/                 # Zustand stores
├── types/                 # TypeScript 타입
└── hooks/                 # Custom hooks
```

## 🎯 주요 페이지

- `/` - 상품 목록 (홈)
- `/product/[handle]` - 상품 상세
- `/auth/login` - 로그인
- `/auth/register` - 회원가입
- `/api/products` - 상품 API

## 🛠️ 개발 가이드

### Shopify Storefront API

상품 데이터를 가져오는 예시:

```typescript
import { getAllProducts } from '@/lib/shopify';

const { products } = await getAllProducts(12);
```

### 장바구니 사용

```typescript
import { useCartStore } from '@/store/useCartStore';

const { addItem, items, totalItems } = useCartStore();

// 상품 추가
addItem({
  id: product.id,
  title: product.title,
  price: product.price,
  // ...
});
```

### 인증

```typescript
import { createClient } from '@/lib/supabase/client';

const supabase = createClient();
const { data } = await supabase.auth.signInWithPassword({
  email,
  password,
});
```

## 🎨 UI/UX 특징

- ✅ Vercel Commerce 영감을 받은 미니멀한 디자인
- ✅ 부드러운 애니메이션과 트랜지션
- ✅ 이미지 로딩 에러 핸들링
- ✅ 스켈레톤 로딩 UI
- ✅ Empty State 디자인
- ✅ Sold Out 배지
- ✅ 실시간 장바구니 업데이트

## 📝 스크립트

```bash
pnpm dev      # 개발 서버 시작
pnpm build    # 프로덕션 빌드
pnpm start    # 프로덕션 서버 실행
pnpm lint     # ESLint 실행
```

## 🔐 환경 변수

| 변수 | 설명 | 필수 |
|------|------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 프로젝트 URL | ✅ |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key | ✅ |
| `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` | Shopify 스토어 도메인 | ✅ |
| `SHOPIFY_STOREFRONT_ACCESS_TOKEN` | Storefront API 토큰 | ✅ |


## 🤝 기여

기여를 환영합니다! Pull Request를 보내주세요.

## 📄 라이선스

MIT License - [LICENSE](LICENSE) 파일을 참고하세요.

## 🙏 감사

- [Next.js](https://nextjs.org/)
- [Shopify](https://shopify.dev/)
- [Supabase](https://supabase.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Vercel Commerce](https://demo.vercel.store/)

---

Made with ❤️ by [SeokJu Lee](https://github.com/sbbtt)
