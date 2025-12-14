package com.shop.service;

import com.shop.constant.ReservationStatus;
import com.shop.dto.ReservationDetailDto;
import com.shop.dto.ReservationFormDto;
import com.shop.dto.ReservationListDto;
import com.shop.entity.Item;
import com.shop.entity.Member;
import com.shop.entity.Reservation;
import com.shop.repository.ItemRepository;
import com.shop.repository.MemberRepository;
import com.shop.repository.ReservationRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.EntityNotFoundException;

@Service
@Transactional
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final MemberRepository memberRepository;
    private final ItemRepository itemRepository;

    public ReservationService(ReservationRepository reservationRepository,
                              MemberRepository memberRepository,
                              ItemRepository itemRepository) {
        this.reservationRepository = reservationRepository;
        this.memberRepository = memberRepository;
        this.itemRepository = itemRepository;
    }

    public Long createReservation(ReservationFormDto dto, String email) {
        Member member = memberRepository.findByEmail(email);
        if (member == null) {
            throw new EntityNotFoundException("회원 정보를 찾을 수 없습니다.");
        }

        Item item = itemRepository.findById(dto.getItemId())
                .orElseThrow(EntityNotFoundException::new);

        Reservation reservation = new Reservation();
        reservation.setMember(member);
        reservation.setItem(item);
        reservation.setPickupDateTime(dto.getPickupDateTime());
        reservation.setMemo(dto.getMemo());
        reservation.setStatus(ReservationStatus.REQUESTED);

        reservationRepository.save(reservation);
        return reservation.getId();
    }

    @Transactional(readOnly = true)
    public Page<ReservationListDto> getReservations(String email, Pageable pageable) {
        return reservationRepository.findByMemberEmailOrderByPickupDateTimeDesc(email, pageable)
                .map(ReservationListDto::new);
    }

    @Transactional(readOnly = true)
    public ReservationDetailDto getReservation(Long id, String email) {
        Reservation reservation = getOwnedReservation(id, email);
        return new ReservationDetailDto(reservation);
    }

    @Transactional(readOnly = true)
    public ReservationFormDto getReservationForm(Long id, String email) {
        Reservation reservation = getOwnedReservation(id, email);
        return ReservationFormDto.of(reservation);
    }

    public Long updateReservation(Long id, ReservationFormDto dto, String email) {
        Reservation reservation = getOwnedReservation(id, email);
        if (reservation.getStatus() == ReservationStatus.CANCELED) {
            throw new IllegalStateException("취소된 예약은 수정할 수 없습니다.");
        }

        Item item = itemRepository.findById(dto.getItemId())
                .orElseThrow(EntityNotFoundException::new);

        reservation.setItem(item);
        reservation.setPickupDateTime(dto.getPickupDateTime());
        reservation.setMemo(dto.getMemo());

        ReservationStatus nextStatus = dto.getStatus() != null ? dto.getStatus() : reservation.getStatus();
        if (nextStatus == ReservationStatus.CONFIRMED) {
            reservation.confirm();
        } else if (nextStatus == ReservationStatus.CANCELED) {
            reservation.cancel();
        } else {
            reservation.setStatus(ReservationStatus.REQUESTED);
        }

        return reservation.getId();
    }

    public void cancelReservation(Long id, String email) {
        Reservation reservation = getOwnedReservation(id, email);
        reservation.cancel();
    }

    @Transactional(readOnly = true)
    public boolean validateReservationOwner(Long id, String email) {
        return reservationRepository.findByIdAndMemberEmail(id, email).isPresent();
    }

    private Reservation getOwnedReservation(Long id, String email) {
        Reservation reservation = reservationRepository.findByIdAndMemberEmail(id, email)
                .orElseThrow(() -> new EntityNotFoundException("예약 정보를 찾을 수 없습니다."));
        return reservation;
    }
}
