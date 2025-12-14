package com.shop.dto;

import com.shop.constant.ReservationStatus;
import com.shop.entity.Reservation;
import org.springframework.format.annotation.DateTimeFormat;

import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;
import java.time.LocalDateTime;

public class ReservationFormDto {

    private Long id;

    @NotNull(message = "상품을 선택해 주세요.")
    private Long itemId;

    @NotNull(message = "픽업 일시를 입력해 주세요.")
    @DateTimeFormat(pattern = "yyyy-MM-dd'T'HH:mm")
    private LocalDateTime pickupDateTime;

    @Size(max = 500, message = "메모는 500자 이내로 입력해 주세요.")
    private String memo;

    private ReservationStatus status;

    public static ReservationFormDto of(Reservation reservation) {
        ReservationFormDto dto = new ReservationFormDto();
        dto.setId(reservation.getId());
        dto.setItemId(reservation.getItem().getId());
        dto.setPickupDateTime(reservation.getPickupDateTime());
        dto.setMemo(reservation.getMemo());
        dto.setStatus(reservation.getStatus());
        return dto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public LocalDateTime getPickupDateTime() {
        return pickupDateTime;
    }

    public void setPickupDateTime(LocalDateTime pickupDateTime) {
        this.pickupDateTime = pickupDateTime;
    }

    public String getMemo() {
        return memo;
    }

    public void setMemo(String memo) {
        this.memo = memo;
    }

    public ReservationStatus getStatus() {
        return status;
    }

    public void setStatus(ReservationStatus status) {
        this.status = status;
    }
}
