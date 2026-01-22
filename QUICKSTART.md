# 🚀 빠른 시작 가이드

Meta 광고 카피 생성기를 5분 안에 시작하는 방법입니다.

## 1단계: 기본 사용법

### 대화형 모드로 실행

```bash
python meta_ad_copy_generator.py
```

화면의 안내를 따라 진행하면 됩니다!

## 2단계: 첫 카피 생성해보기

### Python 스크립트로 사용

```python
from meta_ad_copy_generator import MetaAdCopyGenerator

# 1. 생성기 만들기
generator = MetaAdCopyGenerator()

# 2. 뷰티 카피 5개 생성
copies = generator.generate_copy(
    industry="뷰티",
    product_name="수분 크림",
    count=5
)

# 3. 결과 확인
for copy in copies:
    print(f"헤드라인: {copy['헤드라인']}")
    print(f"본문: {copy['본문']}")
    print(f"CTA: {copy['CTA']}")
    print("-" * 50)
```

## 3단계: CSV로 저장하기

```python
# CSV 파일로 저장
generator.save_to_csv(copies, "my_first_ads.csv")
```

Excel에서 바로 열어보세요!

## 사용 예제 모음 실행

더 많은 예제를 보려면:

```bash
python example_usage.py
```

## 지원하는 업종

- 뷰티
- 패션
- 식품
- 교육
- IT/앱
- 부동산
- 헬스케어

## 다음 단계

- 📖 자세한 사용법은 `META_AD_COPY_README.md` 참고
- 💡 다양한 활용법은 `example_usage.py` 실행
- 🎨 업종별 템플릿 커스터마이징

## 문제가 있나요?

Python 3.6 이상이 필요합니다.

```bash
python --version
```

---

**준비 완료! 지금 바로 광고 카피를 만들어보세요! 🎯**
