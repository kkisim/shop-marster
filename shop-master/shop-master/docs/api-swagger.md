# API 명세 및 Swagger 정리

## 접근 경로
- Swagger UI: `/swagger-ui/index.html`
- OpenAPI JSON: `/v3/api-docs`
- 정적 YAML: `src/main/resources/static/swagger/reservation-api.yaml`

## 공통
- 인증: 세션 기반(로그인 필요). 인증 안 된 상태로 호출하면 401 또는 로그인 페이지로 리다이렉트.
- 요청/응답: `application/json`
- 주요 상태코드: 200 OK, 201 Created, 400 Bad Request(검증 실패), 403 Forbidden(권한 없음), 404 Not Found

## 픽업 예약 API
### 예약 목록 조회
- `GET /api/reservations?page=0&size=10`
- 응답(예시)
```json
{
  "content": [
    { "id": 1, "itemNm": "스니커즈", "pickupAt": "2025-12-11T10:00:00", "status": "REQUESTED" }
  ],
  "totalElements": 1,
  "totalPages": 1,
  "size": 10,
  "number": 0
}
```

### 예약 생성
- `POST /api/reservations`
- 요청
```json
{
  "itemId": 1,
  "pickupDateTime": "2025-12-11T10:00:00",
  "memo": "포장해주세요"
}
```
- 응답: `201 Created`
```json
{ "id": 5 }
```

### 예약 상세
- `GET /api/reservations/{id}`
- 응답
```json
{
  "id": 5,
  "itemNm": "스니커즈",
  "memberEmail": "user@example.com",
  "pickupAt": "2025-12-11 10:00",
  "status": "REQUESTED",
  "memo": "포장해주세요"
}
```

### 예약 수정
- `PUT /api/reservations/{id}`
- 요청(필수: itemId, pickupDateTime)
```json
{
  "itemId": 1,
  "pickupDateTime": "2025-12-11T11:00:00",
  "memo": "시간 변경"
}
```
- 응답: 수정된 상세(JSON)

### 예약 취소
- `POST /api/reservations/{id}/cancel`
- 응답: 200 OK (바디 없음)

## Swagger 유지 가이드
- 스펙 수정 시 `src/main/resources/static/swagger/reservation-api.yaml`를 업데이트 후 서버 재기동.
- 컨트롤러/DTO 변경 시 `@Operation` 등을 추가하면 `/v3/api-docs`가 자동 반영됨(springdoc-openapi).
- 보안 설정: `/v3/api-docs/**`, `/swagger-ui/**`는 `SecurityConfig`에서 permitAll 처리되어 있음.

## 테스트 시나리오 체크리스트
- 예약 생성 → 목록 노출 → 상세 조회
- 예약 수정 → 상세 변경 확인
- 예약 취소 → 목록/상세 상태 `CANCELED` 확인
- 비로그인 호출 시 인증 오류 동작 확인
