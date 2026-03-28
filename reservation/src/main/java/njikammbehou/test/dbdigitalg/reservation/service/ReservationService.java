package njikammbehou.test.dbdigitalg.reservation.service;

import njikammbehou.test.dbdigitalg.reservation.client.AuthProfile;
import njikammbehou.test.dbdigitalg.reservation.dto.ReservationRequest;
import njikammbehou.test.dbdigitalg.reservation.dto.ReservationResponse;
import njikammbehou.test.dbdigitalg.reservation.model.ReservationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface ReservationService {

    ReservationResponse book(ReservationRequest request, AuthProfile profile);

    ReservationResponse findById(UUID reservationId);

    Page<ReservationResponse> listByStatus(ReservationStatus status, Pageable pageable);

    Page<ReservationResponse> list(Pageable pageable);

    Page<ReservationResponse> listForCustomer(String customerEmail, ReservationStatus status, Pageable pageable);
}
