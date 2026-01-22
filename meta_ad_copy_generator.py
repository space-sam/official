"""
Meta 광고 카피 생성기
업종별 특징을 반영한 광고 카피를 대량으로 생성하는 도구

사용법:
    python meta_ad_copy_generator.py
"""

import csv
import random
from datetime import datetime
from typing import List, Dict
import os


class MetaAdCopyGenerator:
    """Meta 광고 카피 생성 클래스"""

    def __init__(self):
        # 업종별 템플릿 정의
        self.industry_templates = {
            "뷰티": {
                "hooks": [
                    "지금 바로 {할인율} 할인!",
                    "{시즌} 필수템, 놓치지 마세요",
                    "피부 고민 해결사!",
                    "✨ 인생템 발견!",
                    "후회 없는 선택",
                ],
                "benefits": [
                    "24시간 지속력",
                    "피부 자극 0%",
                    "즉각적인 효과",
                    "피부과 전문의 추천",
                    "만족도 98%",
                    "민감성 피부 OK",
                ],
                "cta": [
                    "지금 구매하기 👉",
                    "특가 확인하기",
                    "무료 샘플 받기",
                    "더 알아보기",
                    "오늘만 혜택 확인",
                ],
                "keywords": ["수분", "보습", "탄력", "미백", "주름개선", "진정", "영양"]
            },

            "패션": {
                "hooks": [
                    "{시즌} 신상 입고!",
                    "오늘만 {할인율} 특가",
                    "완판 임박! 서두르세요",
                    "🔥 지금 핫한 스타일",
                    "매진 전 GET!",
                ],
                "benefits": [
                    "프리미엄 원단",
                    "착용감 만점",
                    "4계절 활용",
                    "세탁 후에도 변형 없음",
                    "고객 만족도 99%",
                    "스타일리시한 디자인",
                ],
                "cta": [
                    "쇼핑하러 가기",
                    "신상 구경하기",
                    "베스트 상품 보기",
                    "할인 상품 보기",
                    "지금 주문하기",
                ],
                "keywords": ["데일리룩", "오피스룩", "데이트룩", "캐주얼", "포멀", "트렌디"]
            },

            "식품": {
                "hooks": [
                    "건강한 선택, {제품명}",
                    "오늘만 {할인율} 할인",
                    "신선함을 직배송!",
                    "🌿 100% 국내산",
                    "이 맛, 놓치지 마세요",
                ],
                "benefits": [
                    "무첨가 천연 재료",
                    "당일 생산 신선 배송",
                    "영양소 가득",
                    "HACCP 인증",
                    "리뷰 평점 4.9/5",
                    "가족 건강 지킴이",
                ],
                "cta": [
                    "신선식품 주문하기",
                    "할인가 확인하기",
                    "후기 확인하기",
                    "첫 구매 혜택 받기",
                    "정기배송 신청하기",
                ],
                "keywords": ["신선", "유기농", "건강", "맛있는", "영양만점", "프리미엄"]
            },

            "교육": {
                "hooks": [
                    "지금 시작하세요!",
                    "{할인율} 할인 이벤트",
                    "성공의 첫걸음",
                    "📚 전문가가 알려주는",
                    "한정 수량 모집",
                ],
                "benefits": [
                    "1:1 맞춤 코칭",
                    "수료증 발급",
                    "평생 수강 가능",
                    "만족도 97%",
                    "취업 연계 지원",
                    "실무 중심 커리큘럼",
                ],
                "cta": [
                    "무료 체험하기",
                    "커리큘럼 확인하기",
                    "수강 신청하기",
                    "상담 예약하기",
                    "얼리버드 혜택 받기",
                ],
                "keywords": ["전문가", "실무", "경력", "자격증", "취업", "커리어"]
            },

            "IT/앱": {
                "hooks": [
                    "생산성 10배 UP!",
                    "지금 무료 체험",
                    "🚀 혁신적인 솔루션",
                    "업무 효율 극대화",
                    "간편하고 빠르게",
                ],
                "benefits": [
                    "직관적인 UI/UX",
                    "24/7 고객지원",
                    "데이터 보안 완벽",
                    "모든 기기 호환",
                    "사용자 만족도 4.8/5",
                    "무료 업데이트",
                ],
                "cta": [
                    "무료로 시작하기",
                    "데모 영상 보기",
                    "가격 확인하기",
                    "지금 다운로드",
                    "14일 무료 체험",
                ],
                "keywords": ["혁신", "자동화", "효율", "간편", "스마트", "최신"]
            },

            "부동산": {
                "hooks": [
                    "프리미엄 입지!",
                    "특별 분양 혜택",
                    "🏠 내 집 마련의 기회",
                    "투자 가치 UP",
                    "한정 세대 공급",
                ],
                "benefits": [
                    "역세권 도보 5분",
                    "학군 최적지",
                    "대형 브랜드",
                    "투자 수익률 높음",
                    "편의시설 인접",
                    "조망권 우수",
                ],
                "cta": [
                    "모델하우스 방문하기",
                    "분양가 확인하기",
                    "상담 신청하기",
                    "실시간 청약 정보",
                    "VR 투어 체험",
                ],
                "keywords": ["프리미엄", "투자", "입지", "학군", "교통", "편의"]
            },

            "헬스케어": {
                "hooks": [
                    "건강한 변화, 지금!",
                    "전문가와 함께하는",
                    "💪 목표 달성률 95%",
                    "{시즌} 특별 프로모션",
                    "건강 관리의 시작",
                ],
                "benefits": [
                    "1:1 전문 케어",
                    "과학적 프로그램",
                    "개인 맞춤 솔루션",
                    "성공 후기 다수",
                    "평생 관리 시스템",
                    "의료진 협업",
                ],
                "cta": [
                    "무료 상담 받기",
                    "체험 신청하기",
                    "성공사례 보기",
                    "프로그램 확인하기",
                    "지금 시작하기",
                ],
                "keywords": ["건강", "관리", "전문", "과학적", "맞춤", "효과"]
            }
        }

        # 시즌별 키워드
        self.season_keywords = {
            "봄": ["봄", "신학기", "새학기", "환절기"],
            "여름": ["여름", "휴가", "바캉스", "시원한"],
            "가을": ["가을", "환절기", "단풍", "추석"],
            "겨울": ["겨울", "연말", "크리스마스", "새해"]
        }

        # 할인율 옵션
        self.discount_options = ["10%", "20%", "30%", "40%", "50%", "최대 70%"]

    def generate_copy(
        self,
        industry: str,
        product_name: str = "",
        season: str = "",
        count: int = 5
    ) -> List[Dict[str, str]]:
        """
        광고 카피 생성

        Args:
            industry: 업종 (뷰티, 패션, 식품, 교육, IT/앱, 부동산, 헬스케어)
            product_name: 제품명 (선택)
            season: 시즌 (봄, 여름, 가을, 겨울) (선택)
            count: 생성할 카피 개수

        Returns:
            생성된 광고 카피 리스트
        """
        if industry not in self.industry_templates:
            raise ValueError(f"지원하지 않는 업종입니다. 가능한 업종: {list(self.industry_templates.keys())}")

        template = self.industry_templates[industry]
        generated_copies = []

        for i in range(count):
            # 랜덤하게 요소 선택
            hook = random.choice(template["hooks"])
            benefit1 = random.choice(template["benefits"])
            benefit2 = random.choice([b for b in template["benefits"] if b != benefit1])
            cta = random.choice(template["cta"])
            keyword = random.choice(template["keywords"])

            # 템플릿 변수 치환
            if "{할인율}" in hook:
                hook = hook.replace("{할인율}", random.choice(self.discount_options))

            if "{시즌}" in hook and season:
                hook = hook.replace("{시즌}", season)
            elif "{시즌}" in hook:
                hook = hook.replace("{시즌} ", "")

            if "{제품명}" in hook and product_name:
                hook = hook.replace("{제품명}", product_name)

            # 카피 구성
            headline = hook
            primary_text = f"{keyword} {benefit1}, {benefit2}을 경험하세요."
            description = f"{benefit1} + {benefit2}"

            # 다양한 포맷 생성
            copy_variations = [
                {
                    "업종": industry,
                    "제품명": product_name or f"{industry} 제품 {i+1}",
                    "헤드라인": headline,
                    "본문": primary_text,
                    "설명": description,
                    "CTA": cta,
                    "형식": "기본형"
                },
                {
                    "업종": industry,
                    "제품명": product_name or f"{industry} 제품 {i+1}",
                    "헤드라인": headline,
                    "본문": f"{headline}\n\n{primary_text}\n\n{cta}",
                    "설명": f"{benefit1}, {benefit2}",
                    "CTA": cta,
                    "형식": "통합형"
                }
            ]

            generated_copies.append(random.choice(copy_variations))

        return generated_copies

    def generate_bulk(
        self,
        industries: List[str],
        count_per_industry: int = 10
    ) -> List[Dict[str, str]]:
        """
        여러 업종의 광고 카피를 대량으로 생성

        Args:
            industries: 업종 리스트
            count_per_industry: 업종당 생성할 카피 개수

        Returns:
            생성된 모든 광고 카피 리스트
        """
        all_copies = []

        for industry in industries:
            copies = self.generate_copy(industry, count=count_per_industry)
            all_copies.extend(copies)

        return all_copies

    def save_to_csv(self, copies: List[Dict[str, str]], filename: str = None):
        """
        생성된 카피를 CSV 파일로 저장

        Args:
            copies: 저장할 카피 리스트
            filename: 파일명 (선택)
        """
        if filename is None:
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            filename = f"meta_ad_copies_{timestamp}.csv"

        if not filename.endswith('.csv'):
            filename += '.csv'

        with open(filename, 'w', encoding='utf-8-sig', newline='') as f:
            if copies:
                writer = csv.DictWriter(f, fieldnames=copies[0].keys())
                writer.writeheader()
                writer.writerows(copies)

        print(f"✅ {len(copies)}개의 광고 카피가 '{filename}' 파일로 저장되었습니다.")
        return filename


def main():
    """메인 실행 함수"""
    print("=" * 60)
    print("🎯 Meta 광고 카피 생성기")
    print("=" * 60)
    print()

    generator = MetaAdCopyGenerator()

    # 사용 가능한 업종 출력
    available_industries = list(generator.industry_templates.keys())
    print("📋 사용 가능한 업종:")
    for idx, industry in enumerate(available_industries, 1):
        print(f"  {idx}. {industry}")
    print()

    # 사용자 입력 받기
    print("💡 사용 방법:")
    print("  1. 단일 업종 생성")
    print("  2. 전체 업종 대량 생성")
    print()

    choice = input("선택하세요 (1 또는 2): ").strip()

    if choice == "1":
        # 단일 업종 생성
        industry = input(f"업종을 입력하세요 ({', '.join(available_industries)}): ").strip()

        if industry not in available_industries:
            print(f"❌ 올바른 업종을 입력해주세요.")
            return

        product_name = input("제품명 (선택, Enter로 스킵): ").strip()
        season = input("시즌 (봄/여름/가을/겨울, 선택, Enter로 스킵): ").strip()

        try:
            count = int(input("생성할 카피 개수 (기본 5개): ").strip() or "5")
        except ValueError:
            count = 5

        print(f"\n⏳ {industry} 업종의 광고 카피 {count}개를 생성 중...")
        copies = generator.generate_copy(industry, product_name, season, count)

    elif choice == "2":
        # 전체 업종 대량 생성
        try:
            count = int(input("업종당 생성할 카피 개수 (기본 10개): ").strip() or "10")
        except ValueError:
            count = 10

        print(f"\n⏳ 전체 {len(available_industries)}개 업종의 광고 카피를 생성 중...")
        copies = generator.generate_bulk(available_industries, count)

    else:
        print("❌ 올바른 선택이 아닙니다.")
        return

    # 결과 미리보기
    print("\n" + "=" * 60)
    print("📝 생성된 광고 카피 미리보기 (처음 3개)")
    print("=" * 60)

    for idx, copy in enumerate(copies[:3], 1):
        print(f"\n[카피 {idx}]")
        print(f"  업종: {copy['업종']}")
        print(f"  제품명: {copy['제품명']}")
        print(f"  헤드라인: {copy['헤드라인']}")
        print(f"  본문: {copy['본문']}")
        print(f"  CTA: {copy['CTA']}")

    if len(copies) > 3:
        print(f"\n... 외 {len(copies) - 3}개")

    # CSV 저장
    print("\n" + "=" * 60)
    save = input("\nCSV 파일로 저장하시겠습니까? (y/n): ").strip().lower()

    if save == 'y':
        filename = input("파일명 (Enter로 자동 생성): ").strip()
        saved_file = generator.save_to_csv(copies, filename if filename else None)
        print(f"\n✨ 완료! '{saved_file}' 파일을 확인하세요.")
    else:
        print("\n👋 저장하지 않고 종료합니다.")

    print("\n" + "=" * 60)


if __name__ == "__main__":
    main()
