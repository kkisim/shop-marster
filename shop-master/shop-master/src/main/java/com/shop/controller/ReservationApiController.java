package com.shop.controller;

import com.shop.dto.ReservationDetailDto;
import com.shop.dto.ReservationFormDto;
import com.shop.dto.ReservationIdResponse;
import com.shop.dto.ReservationListDto;
import com.shop.service.ReservationService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/reservations")
public class ReservationApiController {

    private final ReservationService reservationService;

    public ReservationApiController(ReservationService reservationService) {
        this.reservationService = reservationService;
    }

    @GetMapping
    public Page<ReservationListDto> list(@RequestParam(value = "page", defaultValue = "0") int page,
                                         @RequestParam(value = "size", defaultValue = "10") int size,
                                         Principal principal) {
        Pageable pageable = PageRequest.of(page, size);
        return reservationService.getReservations(principal.getName(), pageable);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody @Valid ReservationFormDto reservationFormDto,
                                    BindingResult bindingResult,
                                    Principal principal) {
        if (bindingResult.hasErrors()) {
            return badRequest(bindingResult);
        }

        Long reservationId = reservationService.createReservation(reservationFormDto, principal.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(new ReservationIdResponse(reservationId));
    }

    @GetMapping("/{id}")
    public ReservationDetailDto detail(@PathVariable("id") Long id,
                                       Principal principal) {
        return reservationService.getReservation(id, principal.getName());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable("id") Long id,
                                    @RequestBody @Valid ReservationFormDto reservationFormDto,
                                    BindingResult bindingResult,
                                    Principal principal) {
        if (bindingResult.hasErrors()) {
            return badRequest(bindingResult);
        }

        reservationService.updateReservation(id, reservationFormDto, principal.getName());
        ReservationDetailDto detail = reservationService.getReservation(id, principal.getName());
        return ResponseEntity.ok(detail);
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<?> cancel(@PathVariable("id") Long id,
                                    Principal principal) {
        if (!reservationService.validateReservationOwner(id, principal.getName())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("예약 취소 권한이 없습니다.");
        }
        reservationService.cancelReservation(id, principal.getName());
        return ResponseEntity.ok().build();
    }

    private ResponseEntity<String> badRequest(BindingResult bindingResult) {
        StringBuilder sb = new StringBuilder();
        List<FieldError> fieldErrors = bindingResult.getFieldErrors();
        for (FieldError fieldError : fieldErrors) {
            sb.append(fieldError.getDefaultMessage());
        }
        return new ResponseEntity<>(sb.toString(), HttpStatus.BAD_REQUEST);
    }
}
