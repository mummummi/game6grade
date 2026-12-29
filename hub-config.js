/* 우리 반 게임 교실 · 학급 연결 설정
   · url    : 학급 연결 서버(Supabase) 주소 — 모든 선생님이 같이 써요.
   · legacy : 예전에 이 학년 사이트에 박혀 있던 반 코드 (예전 기기만 자동으로 이 반에 남아요)
   반은 선생님 전자칠판에서 [새 학급 만들기]로 만들고, 학생은 학급 코드나 QR로 들어와요. */
window.HUB_CONFIG = { url: "https://uvikvcarmmgwfpozyiuc.supabase.co/rest/v1/rpc/class_hub?apikey=sb_publishable_tDX54KOnJmTtVW1HaURZEA_5om8ZP8x", legacy: "6-1" };
