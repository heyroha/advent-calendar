/**
 * 선물 꾸러미 설정 파일
 *
 * 여기만 고치면 DB 없이도 캘린더가 완성돼요.
 *   - 접속 주소: /c/{token}  (받는 사람만 알 수 있게 추측하기 어려운 값으로 바꿔 주세요)
 *   - gifts 배열의 순서가 문 번호예요. 개수는 자유 (3열이라 3의 배수가 예뻐요)
 *
 * 기프티콘 넣는 법
 *   - image: 기프티콘 캡처 이미지
 *       · public/gifts 폴더에 파일을 넣고 "/gifts/파일이름.png" 로 적거나
 *       · 인터넷에 올린 이미지 주소 "https://..." 를 그대로 적어요
 *   - link: 기프티콘 받기 링크 (선물하기 링크, 쿠폰 페이지 등). 버튼으로 보여요
 *   - 둘 다 넣어도 되고, 둘 다 비우면 메시지만 나와요
 */

import type { IllustName } from "@/components/illust-names";

export type Gift = {
  /** 문을 열면 안에 들어 있는 일러스트 (src/components/Illust.tsx 의 ILLUST_NAMES 중 하나) */
  icon: IllustName;
  /** 선물 이름 (예: "아이스 아메리카노") */
  title?: string;
  /** 카드에 적을 메시지. 줄바꿈은 \n */
  message: string;
  /** 기프티콘 이미지 경로 또는 URL */
  image?: string;
  /** 기프티콘 받기 링크 */
  link?: string;
  /** 링크 버튼 문구 (기본: "기프티콘 받으러 가기") */
  linkLabel?: string;
};

export const birthday = {
  token: "demo",
  recipientName: "OO",
  title: "HAPPY BIRTHDAY",

  gifts: [
    {
      icon: "coffee",
      title: "아이스 아메리카노",
      message: "생일 아침은 커피 한 잔으로 시작하자!\n오늘 하루 제일 행복하길",
      image: "/gifts/coffee.svg",
      link: "https://example.com/gift/coffee",
    },
    { icon: "balloon", title: "풍선 하나", message: "첫 번째 문 열었다!\n남은 문도 기대해줘" },
    {
      icon: "cake",
      title: "조각 케이크",
      message: "케이크 없는 생일은 없지\n촛불 끄고 소원 꼭 빌기!",
      image: "/gifts/cake.svg",
    },
    { icon: "flowers", title: "노란 꽃다발", message: "너는 꽃처럼 늘 밝게 웃어서 좋아" },
    { icon: "cat-orange", title: "고양이 인형", message: "힘든 날엔 이 고양이 꼭 안아주기" },
    {
      icon: "gift",
      title: "깜짝 선물",
      message: "이건 진짜 선물이야!\n버튼 눌러서 받아줘",
      link: "https://example.com/gift/surprise",
      linkLabel: "선물 받으러 가기",
    },
    { icon: "strawberry", title: "딸기", message: "딸기처럼 상큼한 한 해 되자" },
    { icon: "cat-wave", title: "안녕 인사", message: "올해도 같이 사진 많이 찍고\n맛있는 거 많이 먹자!" },
    { icon: "music", title: "생일 노래", message: "생일 축하합니다~ 생일 축하합니다~" },
    {
      icon: "icecream",
      title: "아이스크림",
      message: "달달한 거 먹고 기분 UP",
      image: "/gifts/icecream.svg",
      link: "https://example.com/gift/icecream",
    },
    { icon: "star", title: "별 하나", message: "넌 나한테 제일 빛나는 별이야" },
    { icon: "letter", title: "편지", message: "말로 다 못 한 고마운 마음을\n여기 꾹꾹 담아둘게" },
    { icon: "clover", title: "네잎클로버", message: "올해는 행운만 가득하길! 늘 응원해" },
    { icon: "cat-kiss", title: "뽀뽀 한 번", message: "쪽! 오늘의 주인공은 너야" },
    {
      icon: "cat-cake",
      title: "마지막 선물",
      message: "마지막 문까지 열어줘서 고마워!\n세상에서 제일 행복한 생일 보내",
      image: "/gifts/cake.svg",
      link: "https://example.com/gift/final",
      linkLabel: "마지막 선물 받기",
    },
  ] satisfies Gift[],
};
