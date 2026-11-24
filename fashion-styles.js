// Fashion presentations; personality descriptions are shared across styles.
const FASHION_STYLES = {
  "INTJ": {
    "women": {
      "image": "assets/types/intj.jpg",
      "description": "블랙 블레이저와 그레이 와이드 팬츠로 만드는 날카로운 테일러링."
    },
    "men": {
      "image": "assets/types/intj-men.jpg",
      "description": "차콜 롱 블레이저와 하이넥, 스트레이트 슬랙스로 완성하는 절제된 레이어드."
    }
  },
  "INTP": {
    "men": {
      "image": "assets/types/intp.jpg",
      "description": "유틸리티 베스트와 카고 팬츠, 헤드폰으로 표현하는 편안한 테크 무드."
    },
    "women": {
      "image": "assets/types/intp-women.jpg",
      "description": "그레이 포켓 베스트와 그래픽 티, 와이드 카고에 실버 스니커즈를 더한 테크 캐주얼."
    }
  },
  "ENTJ": {
    "women": {
      "image": "assets/types/entj.jpg",
      "description": "브라운 파워 숄더 재킷과 아이보리 셔츠로 드러내는 선명한 존재감."
    },
    "men": {
      "image": "assets/types/entj-men.jpg",
      "description": "다크 브라운 더블 수트와 크림 셔츠, 레더 로퍼로 균형 잡힌 파워 드레싱."
    }
  },
  "ENTP": {
    "women": {
      "image": "assets/types/entp-women-casual.jpg",
      "description": "네이비 코튼 재킷과 화이트 티, 스트레이트 데님에 블랙 로퍼를 더한 깔끔한 데일리 룩."
    },
    "men": {
      "image": "assets/types/entp-men-casual.jpg",
      "description": "네이비 캐주얼 재킷과 그레이 티, 스트레이트 데님에 화이트 스니커즈를 조합한 편안한 모던 캐주얼."
    }
  },
  "INFJ": {
    "women": {
      "image": "assets/types/infj-women-casual.jpg",
      "description": "오트밀 카디건과 세이지 이너, 차콜 슬랙스에 브라운 로퍼를 더한 차분한 일상 스타일."
    },
    "men": {
      "image": "assets/types/infj-men.jpg",
      "description": "플럼 롱코트에 세이지 니트와 토프 팬츠를 겹쳐 입는 조용한 컬러 레이어드."
    }
  },
  "INFP": {
    "women": {
      "image": "assets/types/infp.jpg",
      "description": "아이보리 크로셰와 파스텔 롱스커트, 브라운 부츠의 로맨틱 빈티지."
    },
    "men": {
      "image": "assets/types/infp-men.jpg",
      "description": "아이보리 크로셰 카디건과 더스티 로즈 셔츠, 워시드 데님으로 표현하는 낭만적인 빈티지."
    }
  },
  "ENFJ": {
    "men": {
      "image": "assets/types/enfj.jpg",
      "description": "크림 트렌치와 샴페인 셔츠, 카멜 팬츠로 완성하는 따뜻한 우아함."
    },
    "women": {
      "image": "assets/types/enfj-women.jpg",
      "description": "크림 트렌치에 샴페인 블라우스와 카멜 플리츠 스커트를 더한 부드러운 클래식."
    }
  },
  "ENFP": {
    "women": {
      "image": "assets/types/enfp.jpg",
      "description": "코랄 카디건과 라임 티, 블루 플레어 데님의 자유로운 컬러 팝."
    },
    "men": {
      "image": "assets/types/enfp-men.jpg",
      "description": "코랄 니트와 라임 티, 블루 와이드 데님에 옐로우 벨트를 더한 경쾌한 Y2K."
    }
  },
  "ISTJ": {
    "men": {
      "image": "assets/types/istj.jpg",
      "description": "네이비 롱코트와 옥스포드 셔츠, 그레이 팬츠의 정돈된 클래식."
    },
    "women": {
      "image": "assets/types/istj-women.jpg",
      "description": "네이비 더블 코트와 블루 셔츠, 그레이 테일러드 팬츠로 구성한 단정한 에센셜."
    }
  },
  "ISFJ": {
    "women": {
      "image": "assets/types/isfj.jpg",
      "description": "오트밀 카디건과 베이지 팬츠, 토트백의 포근한 소프트 클래식."
    },
    "men": {
      "image": "assets/types/isfj-men.jpg",
      "description": "오트밀 카디건과 크림 셔츠, 베이지 치노에 스웨이드 로퍼를 더한 편안한 레이어드."
    }
  },
  "ESTJ": {
    "men": {
      "image": "assets/types/estj.jpg",
      "description": "체크 재킷과 블랙 터틀넥의 구조적이고 깔끔한 스마트 캐주얼."
    },
    "women": {
      "image": "assets/types/estj-women.jpg",
      "description": "브라운 체크 재킷과 블랙 터틀넥, 크리스프한 슬랙스의 균형 잡힌 테일러링."
    }
  },
  "ESFJ": {
    "women": {
      "image": "assets/types/esfj.jpg",
      "description": "핑크 트위드와 인디고 데님, 발레 플랫의 밝은 프렌치 캐주얼."
    },
    "men": {
      "image": "assets/types/esfj-men-casual.jpg",
      "description": "라이트 베이지 블루종과 화이트 티, 네이비 치노와 화이트 스니커즈로 완성하는 단정한 데일리 룩."
    }
  },
  "ISTP": {
    "men": {
      "image": "assets/types/istp.jpg",
      "description": "올리브 유틸리티 베스트와 카고 팬츠의 기능적인 테크 스트리트."
    },
    "women": {
      "image": "assets/types/istp-women.jpg",
      "description": "올리브 포켓 베스트와 블랙 이너, 카고 팬츠에 청키 부츠를 조합한 유틸리티 룩."
    }
  },
  "ISFP": {
    "women": {
      "image": "assets/types/isfp.jpg",
      "description": "어스톤 패치워크 데님과 테라코타 니트의 자연스러운 텍스처 믹스."
    },
    "men": {
      "image": "assets/types/isfp-men.jpg",
      "description": "패치워크 데님 재킷과 테라코타 니트, 루즈한 어스톤 팬츠의 아트 캐주얼."
    }
  },
  "ESTP": {
    "women": {
      "image": "assets/types/estp.jpg",
      "description": "레드·블랙 레이서 재킷과 배기 데님으로 표현하는 대담한 스트리트."
    },
    "men": {
      "image": "assets/types/estp-men.jpg",
      "description": "레드·블랙 레더 재킷에 블랙 배기 데님과 볼드 스니커즈를 더한 스포티 스트리트."
    }
  },
  "ESFP": {
    "women": {
      "image": "assets/types/esfp-women-casual.jpg",
      "description": "차분한 코랄 카디건과 화이트 티, 블루 스트레이트 데님에 스니커즈를 더한 산뜻한 캐주얼."
    },
    "men": {
      "image": "assets/types/esfp-men-casual.jpg",
      "description": "더스티 블루 오버셔츠와 화이트 티, 인디고 데님에 화이트 스니커즈를 더한 편안한 데일리 룩."
    }
  }
};
