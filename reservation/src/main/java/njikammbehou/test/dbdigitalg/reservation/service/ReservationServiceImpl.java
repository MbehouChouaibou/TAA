package njikammbehou.test.dbdigitalg.reservation.service;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import njikammbehou.test.dbdigitalg.reservation.client.AuthProfile;
import njikammbehou.test.dbdigitalg.reservation.dto.ReservationMapper;
import njikammbehou.test.dbdigitalg.reservation.dto.ReservationRequest;
import njikammbehou.test.dbdigitalg.reservation.dto.ReservationResponse;
import njikammbehou.test.dbdigitalg.reservation.event.ReservationBookedEvent;
import njikammbehou.test.dbdigitalg.reservation.model.Reservation;
import njikammbehou.test.dbdigitalg.reservation.model.ReservationStatus;
import njikammbehou.test.dbdigitalg.reservation.policy.ReservationPolicy;
import njikammbehou.test.dbdigitalg.reservation.repository.ReservationRepository;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.UUID;

@Service
@RequiredArgsConstructor
class ReservationServiceImpl implements ReservationService {

    private final ReservationRepository repository;
    private final ReservationMapper mapper;
    private final ReservationPolicy reservationPolicy;
    private final ApplicationEventPublisher eventPublisher;

    @Override
    @Transactional
    public ReservationResponse book(ReservationRequest request, AuthProfile profile) {
        reservationPolicy.validate(request);
        Reservation entity = mapper.toEntity(request, profile);
        entity = repository.save(entity);
        eventPublisher.publishEvent(new ReservationBookedEvent(entity.getId(), entity.getTripId(),
                entity.getCustomerName(), entity.getCustomerEmail(), entity.getStartAt(), entity.getEndAt(),
                entity.getSeatNumber(), entity.getBoardingStop(), entity.getDropoffStop(), entity.getBusNumber(),
                entity.getAsset(), entity.getBoardingStatus(), entity.getPriorityStatus()));
        return mapper.toResponse(entity);
    }

    @Override
    @Transactional(readOnly = true)
    public ReservationResponse findById(UUID reservationId) {
        return repository.findById(reservationId)
                .map(mapper::toResponse)
                .orElseThrow(() -> new EntityNotFoundException("Reservation not found: " + reservationId));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ReservationResponse> listByStatus(ReservationStatus status, Pageable pageable) {
        return repository.findByStatus(status, pageable)
                .map(mapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ReservationResponse> list(Pageable pageable) {
        return repository.findAll(pageable)
                .map(mapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ReservationResponse> listForCustomer(String customerEmail, ReservationStatus status, Pageable pageable) {
        if (!StringUtils.hasText(customerEmail)) {
            throw new IllegalArgumentException("Customer email is required to fetch reservations.");
        }

        Page<Reservation> page = status == null
                ? repository.findByCustomerEmail(customerEmail, pageable)
                : repository.findByCustomerEmailAndStatus(customerEmail, status, pageable);
        return page.map(mapper::toResponse);
    }
}
