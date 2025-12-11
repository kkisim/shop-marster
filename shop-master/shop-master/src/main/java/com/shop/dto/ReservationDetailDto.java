package com.shop.dto;

import com.shop.constant.ReservationStatus;
import com.shop.entity.Reservation;
import lombok.Getter;
import lombok.Setter;

import java.time.format.DateTimeFormatter;

@Getter
@Setter
public class ReservationDetailDto {

    private Long id;
    private String itemNm;
    private String memberEmail;
    private String pickupAt;
    private ReservationStatus status;
    private String memo;

    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    public ReservationDetailDto(Reservation reservation) {
        this.id = reservation.getId();
        this.itemNm = reservation.getItem().getItemNm();
        this.memberEmail = reservation.getMember().getEmail();
        this.pickupAt = reservation.getPickupDateTime().format(FORMATTER);
        this.status = reservation.getStatus();
        this.memo = reservation.getMemo();
    }
}
