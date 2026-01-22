"""
Meta 광고 카피 생성기 사용 예제 모음
다양한 시나리오별 활용 방법을 보여줍니다.
"""

from meta_ad_copy_generator import MetaAdCopyGenerator


def example_1_single_industry():
    """예제 1: 단일 업종 카피 생성"""
    print("\n" + "="*60)
    print("예제 1: 뷰티 업종 카피 5개 생성")
    print("="*60)

    generator = MetaAdCopyGenerator()

    copies = generator.generate_copy(
        industry="뷰티",
        product_name="수분 크림",
        season="겨울",
        count=5
    )

    for idx, copy in enumerate(copies, 1):
        print(f"\n[카피 {idx}]")
        print(f"  제품명: {copy['제품명']}")
        print(f"  헤드라인: {copy['헤드라인']}")
        print(f"  본문: {copy['본문']}")
        print(f"  CTA: {copy['CTA']}")


def example_2_bulk_generation():
    """예제 2: 여러 업종 대량 생성"""
    print("\n" + "="*60)
    print("예제 2: 뷰티, 패션, 식품 업종 대량 생성 (각 10개)")
    print("="*60)

    generator = MetaAdCopyGenerator()

    industries = ["뷰티", "패션", "식품"]
    bulk_copies = generator.generate_bulk(industries, count_per_industry=10)

    print(f"\n✅ 총 {len(bulk_copies)}개의 광고 카피 생성 완료!")

    # 업종별 개수 확인
    for industry in industries:
        count = len([c for c in bulk_copies if c['업종'] == industry])
        print(f"  - {industry}: {count}개")

    # CSV 저장
    generator.save_to_csv(bulk_copies, "example_bulk_ads.csv")


def example_3_all_industries():
    """예제 3: 전체 업종 카피 생성"""
    print("\n" + "="*60)
    print("예제 3: 전체 7개 업종 카피 생성 (각 5개)")
    print("="*60)

    generator = MetaAdCopyGenerator()

    # 모든 업종에 대해 카피 생성
    all_industries = list(generator.industry_templates.keys())
    all_copies = generator.generate_bulk(all_industries, count_per_industry=5)

    print(f"\n✅ 총 {len(all_copies)}개의 광고 카피 생성 완료!")
    print("\n업종별 미리보기:")

    # 각 업종의 첫 번째 카피만 출력
    for industry in all_industries:
        industry_copy = next(c for c in all_copies if c['업종'] == industry)
        print(f"\n[{industry}]")
        print(f"  헤드라인: {industry_copy['헤드라인']}")
        print(f"  CTA: {industry_copy['CTA']}")

    generator.save_to_csv(all_copies, "example_all_industries.csv")


def example_4_seasonal_campaign():
    """예제 4: 시즌별 캠페인"""
    print("\n" + "="*60)
    print("예제 4: 패션 업종 시즌별 캠페인")
    print("="*60)

    generator = MetaAdCopyGenerator()

    seasons = ["봄", "여름", "가을", "겨울"]
    all_seasonal_copies = []

    for season in seasons:
        copies = generator.generate_copy(
            industry="패션",
            season=season,
            count=3
        )
        all_seasonal_copies.extend(copies)
        print(f"  {season}: {len(copies)}개 생성")

    print(f"\n✅ 총 {len(all_seasonal_copies)}개의 시즌별 카피 생성!")

    # 시즌별 첫 번째 카피 미리보기
    print("\n시즌별 헤드라인 미리보기:")
    for season in seasons:
        seasonal_copy = next(
            (c for c in all_seasonal_copies if season in c.get('본문', '') or season in c.get('헤드라인', '')),
            all_seasonal_copies[0]
        )
        print(f"  {season}: {seasonal_copy['헤드라인']}")

    generator.save_to_csv(all_seasonal_copies, "example_seasonal_campaign.csv")


def example_5_ab_testing():
    """예제 5: A/B 테스트용 카피 생성"""
    print("\n" + "="*60)
    print("예제 5: IT/앱 업종 A/B 테스트용 카피 20개")
    print("="*60)

    generator = MetaAdCopyGenerator()

    # 동일 제품에 대해 다양한 변형 생성
    test_copies = generator.generate_copy(
        industry="IT/앱",
        product_name="생산성 향상 앱",
        count=20
    )

    print(f"\n✅ A/B 테스트용 {len(test_copies)}개 변형 생성 완료!")

    # 처음 5개만 미리보기
    print("\n처음 5개 변형:")
    for idx, copy in enumerate(test_copies[:5], 1):
        print(f"\n  변형 {idx}: {copy['헤드라인']}")

    generator.save_to_csv(test_copies, "example_ab_testing.csv")


def example_6_custom_workflow():
    """예제 6: 맞춤형 워크플로우"""
    print("\n" + "="*60)
    print("예제 6: 클라이언트별 맞춤 카피 생성")
    print("="*60)

    generator = MetaAdCopyGenerator()

    # 클라이언트별 담당 업종
    clients = {
        "뷰티브랜드A": ["뷰티"],
        "패션브랜드B": ["패션"],
        "식품브랜드C": ["식품"],
        "종합브랜드D": ["뷰티", "패션", "헬스케어"]
    }

    total_copies = 0

    for client, industries in clients.items():
        copies = generator.generate_bulk(industries, count_per_industry=5)
        generator.save_to_csv(copies, f"example_{client}.csv")
        print(f"  {client}: {len(copies)}개 카피 생성 → example_{client}.csv")
        total_copies += len(copies)

    print(f"\n✅ 총 {total_copies}개 카피가 {len(clients)}개 파일로 저장되었습니다!")


def example_7_monthly_campaign():
    """예제 7: 월간 캠페인 기획"""
    print("\n" + "="*60)
    print("예제 7: 월간 캠페인용 대량 카피 생성")
    print("="*60)

    from datetime import datetime

    generator = MetaAdCopyGenerator()

    # 이번 달 캠페인용 카피 대량 생성
    industries = ["뷰티", "패션", "식품", "교육"]
    monthly_copies = generator.generate_bulk(industries, count_per_industry=15)

    # 월별 파일명
    month = datetime.now().strftime("%Y년%m월")
    filename = f"example_monthly_campaign_{datetime.now().strftime('%Y%m')}.csv"

    print(f"\n📅 {month} 캠페인 카피:")
    print(f"  - 총 업종: {len(industries)}개")
    print(f"  - 총 카피: {len(monthly_copies)}개")
    print(f"  - 업종당 평균: {len(monthly_copies) // len(industries)}개")

    generator.save_to_csv(monthly_copies, filename)
    print(f"\n✅ {filename} 파일로 저장 완료!")


def main():
    """모든 예제 실행"""
    print("\n" + "="*60)
    print("🎯 Meta 광고 카피 생성기 - 사용 예제 모음")
    print("="*60)
    print("\n실행할 예제를 선택하세요:")
    print("  1. 단일 업종 카피 생성")
    print("  2. 여러 업종 대량 생성")
    print("  3. 전체 업종 카피 생성")
    print("  4. 시즌별 캠페인")
    print("  5. A/B 테스트용 카피")
    print("  6. 클라이언트별 맞춤 카피")
    print("  7. 월간 캠페인 기획")
    print("  8. 모든 예제 실행")
    print("  0. 종료")

    choice = input("\n선택 (0-8): ").strip()

    examples = {
        "1": example_1_single_industry,
        "2": example_2_bulk_generation,
        "3": example_3_all_industries,
        "4": example_4_seasonal_campaign,
        "5": example_5_ab_testing,
        "6": example_6_custom_workflow,
        "7": example_7_monthly_campaign,
    }

    if choice == "0":
        print("\n👋 종료합니다.")
        return

    if choice == "8":
        # 모든 예제 실행
        for example_func in examples.values():
            example_func()
            print("\n" + "-"*60)
        print("\n✨ 모든 예제 실행 완료!")
    elif choice in examples:
        examples[choice]()
        print("\n✨ 완료!")
    else:
        print("\n❌ 올바른 선택이 아닙니다.")


if __name__ == "__main__":
    main()
