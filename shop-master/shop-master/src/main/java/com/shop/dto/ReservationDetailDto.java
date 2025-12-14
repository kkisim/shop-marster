package com.shop.dto;

import com.shop.constant.ReservationStatus;
import com.shop.entity.Reservation;

import java.time.format.DateTimeFormatter;

public class ReservationDetailDto {

    private Long id;
    private Long itemId;
    private String itemNm;
    private String memberEmail;
    private String pickupAt;
    private ReservationStatus status;
    private String memo;

    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    public ReservationDetailDto(Reservation reservation) {
        this.id = reservation.getId();
        this.itemId = reservation.getItem().getId();
        this.itemNm = reservation.getItem().getItemNm();
        this.memberEmail = reservation.getMember().getEmail();
        this.pickupAt = reservation.getPickupDateTime().format(FORMATTER);
        this.status = reservation.getStatus();
        this.memo = reservation.getMemo();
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

    public String getItemNm() {
        return itemNm;
    }

    public void setItemNm(String itemNm) {
        this.itemNm = itemNm;
    }

    public String getMemberEmail() {
        return memberEmail;
    }

    public void setMemberEmail(String memberEmail) {
        this.memberEmail = memberEmail;
    }

    public String getPickupAt() {
        return pickupAt;
    }

    public void setPickupAt(String pickupAt) {
        this.pickupAt = pickupAt;
    }

    public ReservationStatus getStatus() {
        return status;
    }

    public void setStatus(ReservationStatus status) {
        this.status = status;
    }

    public String getMemo() {
        return memo;
    }

    public void setMemo(String memo) {
        this.memo = memo;
    }
}
