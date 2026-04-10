export const ko = {
  auth: {
    login: {
      title: "계정에 로그인하세요",
      fields: {
        email: "이메일",
        password: "비밀번호",
      },
      actions: {
        submit: "로그인",
        submitting: "로그인 중...",
      },
      errors: {
        invalidCredentials: "이메일 또는 비밀번호가 올바르지 않습니다.",
        forbidden: "접근 권한이 없습니다.",
        serverError: "서버 오류가 발생했습니다. 잠시 후 다시 시도하세요.",
        networkError: "네트워크 연결을 확인한 후 다시 시도하세요.",
        generic: "로그인에 실패했습니다.",
      },
    },
  },
  chat: {
    placeholder: "무엇이든 물어보세요.",
    loading: "답변 생성 중...",
    inputPlaceholder: "메시지를 입력하세요...",
    actions: {
      submit: "전송",
    },
    dev: {
      sidebarPlaceholder: "사이드바 (개발 중)",
      springBootPending: "Spring Boot 연동 준비 중입니다.",
    },
  },
  common: {
    actions: {
      close: "닫기",
      submit: "제출",
    },
    status: {
      loading: "로딩 중",
      submitting: "제출 중",
    },
  },
  sidebar: {
    toggle: "사이드바 토글",
    title: "사이드바",
    description: "모바일 사이드바입니다.",
  },
  message: {
    branch: {
      previous: "이전 브랜치",
      next: "다음 브랜치",
      page: (current: number, total: number) => `${current} / ${total}`,
    },
  },
  meta: {
    title: "BizBot",
    description: "RAG 기반 기업 챗봇",
  },
} as const;

export type LoginErrorKey = keyof typeof ko.auth.login.errors;
