package com.shop.dto;

import com.shop.constant.ReservationStatus;
import com.shop.entity.Reservation;
import lombok.Getter;
import lombok.Setter;

import java.time.format.DateTimeFormatter;

@Getter
@Setter
public class ReservationListDto {

    private Long id;
    private String itemNm;
    private String pickupAt;
    private ReservationStatus status;

    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    public ReservationListDto(Reservation reservation) {
        this.id = reservation.getId();
        this.itemNm = reservation.getItem().getItemNm();
        this.pickupAt = reservation.getPickupDateTime().format(FORMATTER);
        this.status = reservation.getStatus();
    }
}
