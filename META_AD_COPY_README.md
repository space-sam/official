# 🎯 Meta 광고 카피 생성기

업종별 특징을 반영한 Meta(Facebook/Instagram) 광고 카피를 대량으로 생성하는 Python 도구입니다.

## 📋 주요 기능

- ✅ **7개 업종 지원**: 뷰티, 패션, 식품, 교육, IT/앱, 부동산, 헬스케어
- ✅ **업종별 맞춤 템플릿**: 각 업종의 특성을 반영한 카피 생성
- ✅ **대량 생성**: 한 번에 수십~수백 개의 카피 생성 가능
- ✅ **CSV 출력**: Excel에서 바로 사용 가능한 CSV 파일 생성
- ✅ **다양한 변형**: 헤드라인, 본문, 설명, CTA 등 다양한 포맷

## 🚀 빠른 시작

### 1. 기본 실행

```bash
python meta_ad_copy_generator.py
```

대화형 모드로 실행되며, 단계별로 안내를 따라 진행하면 됩니다.

### 2. Python 코드로 사용

```python
from meta_ad_copy_generator import MetaAdCopyGenerator

# 생성기 초기화
generator = MetaAdCopyGenerator()

# 뷰티 업종 카피 5개 생성
copies = generator.generate_copy(
    industry="뷰티",
    product_name="수분 크림",
    season="겨울",
    count=5
)

# CSV 파일로 저장
generator.save_to_csv(copies, "beauty_ads.csv")
```

## 📖 사용 예제

### 예제 1: 단일 업종 카피 생성

```python
generator = MetaAdCopyGenerator()

# 패션 업종의 광고 카피 10개 생성
fashion_copies = generator.generate_copy(
    industry="패션",
    product_name="니트 원피스",
    season="가을",
    count=10
)

# 결과 출력
for copy in fashion_copies:
    print(f"헤드라인: {copy['헤드라인']}")
    print(f"본문: {copy['본문']}")
    print(f"CTA: {copy['CTA']}")
    print("-" * 50)
```

### 예제 2: 여러 업종 대량 생성

```python
generator = MetaAdCopyGenerator()

# 뷰티, 패션, 식품 업종의 카피를 각 20개씩 생성 (총 60개)
industries = ["뷰티", "패션", "식품"]
bulk_copies = generator.generate_bulk(industries, count_per_industry=20)

# CSV로 저장
generator.save_to_csv(bulk_copies, "bulk_ad_copies.csv")
print(f"총 {len(bulk_copies)}개의 광고 카피 생성 완료!")
```

### 예제 3: 맞춤형 스크립트

```python
generator = MetaAdCopyGenerator()

# IT/앱 업종에 특화된 카피 생성
it_copies = []
for i in range(3):
    copies = generator.generate_copy(
        industry="IT/앱",
        product_name=f"생산성 앱 v{i+1}",
        count=5
    )
    it_copies.extend(copies)

# 각 카피에 캠페인 정보 추가
for idx, copy in enumerate(it_copies):
    copy['캠페인'] = f"IT앱_캠페인_{idx//5 + 1}"
    copy['광고세트'] = f"세트_{idx % 5 + 1}"

generator.save_to_csv(it_copies, "it_campaign.csv")
```

## 🎨 지원 업종 및 특징

| 업종 | 특징 | 예시 키워드 |
|------|------|-------------|
| 뷰티 | 효과, 성분, 만족도 중심 | 수분, 보습, 탄력, 미백 |
| 패션 | 트렌드, 스타일, 할인 중심 | 데일리룩, 신상, 트렌디 |
| 식품 | 신선함, 건강, 품질 중심 | 신선, 유기농, 건강 |
| 교육 | 성공, 전문성, 실무 중심 | 전문가, 실무, 커리어 |
| IT/앱 | 효율, 혁신, 편의 중심 | 혁신, 자동화, 효율 |
| 부동산 | 입지, 투자가치 중심 | 프리미엄, 투자, 입지 |
| 헬스케어 | 건강, 전문성, 효과 중심 | 건강, 관리, 전문 |

## 📊 생성되는 카피 구조

각 광고 카피는 다음 요소를 포함합니다:

```
업종: 뷰티
제품명: 수분 크림
헤드라인: 지금 바로 30% 할인!
본문: 수분 24시간 지속력, 피부 자극 0%을 경험하세요.
설명: 24시간 지속력 + 피부 자극 0%
CTA: 지금 구매하기 👉
형식: 기본형
```

## 💡 활용 팁

### 1. A/B 테스트용 카피 생성
```python
# 동일 제품에 대해 다양한 카피 변형 생성
test_copies = generator.generate_copy(
    industry="뷰티",
    product_name="비타민C 세럼",
    count=20  # 20가지 변형 생성
)
```

### 2. 시즌별 캠페인
```python
seasons = ["봄", "여름", "가을", "겨울"]
seasonal_copies = []

for season in seasons:
    copies = generator.generate_copy(
        industry="패션",
        season=season,
        count=10
    )
    seasonal_copies.extend(copies)
```

### 3. 업종별 분류 저장
```python
generator = MetaAdCopyGenerator()

for industry in ["뷰티", "패션", "식품"]:
    copies = generator.generate_copy(industry, count=15)
    generator.save_to_csv(copies, f"{industry}_ads.csv")
```

## 🔧 커스터마이징

### 새로운 업종 추가

`meta_ad_copy_generator.py` 파일의 `industry_templates`에 새로운 업종을 추가할 수 있습니다:

```python
"새업종": {
    "hooks": ["훅 문구 1", "훅 문구 2", ...],
    "benefits": ["혜택 1", "혜택 2", ...],
    "cta": ["CTA 1", "CTA 2", ...],
    "keywords": ["키워드1", "키워드2", ...]
}
```

### 할인율 옵션 변경

```python
self.discount_options = ["15%", "25%", "35%", "45%"]
```

## 📦 CSV 파일 활용

생성된 CSV 파일은 다음과 같이 활용할 수 있습니다:

1. **Excel/Google Sheets에서 직접 열기**
   - UTF-8 인코딩으로 저장되어 한글이 깨지지 않습니다

2. **Meta 광고 관리자에 일괄 업로드**
   - 컬럼 매핑하여 대량 광고 생성

3. **필터링 및 선별**
   - Excel에서 필터 기능으로 원하는 카피만 선택

## 🎓 실전 활용 시나리오

### 시나리오 1: 신규 브랜드 런칭
```python
# 5개 업종, 각 30개씩 총 150개의 카피 생성
generator = MetaAdCopyGenerator()
launch_copies = generator.generate_bulk(
    ["뷰티", "패션", "식품", "교육", "IT/앱"],
    count_per_industry=30
)
generator.save_to_csv(launch_copies, "brand_launch_2024.csv")
```

### 시나리오 2: 월간 캠페인 기획
```python
# 이번 달 전체 업종 캠페인 카피 생성
generator = MetaAdCopyGenerator()
monthly_copies = generator.generate_bulk(
    list(generator.industry_templates.keys()),
    count_per_industry=20
)

# 월별 파일명으로 저장
from datetime import datetime
month = datetime.now().strftime("%Y%m")
generator.save_to_csv(monthly_copies, f"campaign_{month}.csv")
```

### 시나리오 3: 클라이언트별 맞춤 카피
```python
clients = {
    "클라이언트A": ["뷰티", "헬스케어"],
    "클라이언트B": ["패션", "식품"],
    "클라이언트C": ["IT/앱", "교육"]
}

generator = MetaAdCopyGenerator()

for client, industries in clients.items():
    copies = generator.generate_bulk(industries, count_per_industry=15)
    generator.save_to_csv(copies, f"{client}_ads.csv")
    print(f"✅ {client}: {len(copies)}개 카피 생성 완료")
```

## 🤝 기여하기

이 도구에 새로운 업종, 템플릿, 기능을 추가하고 싶으시다면:

1. 코드를 수정하여 개선사항을 적용하세요
2. 새로운 템플릿이나 키워드를 추가하세요
3. 사용 예제를 공유해주세요

## 📝 라이선스

이 프로젝트는 자유롭게 사용, 수정, 배포할 수 있습니다.

## 📞 문의

- 버그 리포트, 기능 제안은 이슈로 등록해주세요
- 실무 활용 사례를 공유해주시면 큰 도움이 됩니다!

---

**Made with ❤️ for Performance Marketers**
