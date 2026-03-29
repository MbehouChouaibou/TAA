package njikammbehou.test.dbdigitalg.reservation.dto;

import njikammbehou.test.dbdigitalg.reservation.client.AuthProfile;
import njikammbehou.test.dbdigitalg.reservation.model.Reservation;
import njikammbehou.test.dbdigitalg.reservation.model.ReservationStatus;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import java.util.LinkedHashSet;
import java.util.Set;

@Component
public class ReservationMapper {

    public Reservation toEntity(ReservationRequest request, AuthProfile profile) {
        Set<String> amenities = request.getAmenities() == null
                ? new LinkedHashSet<>()
                : new LinkedHashSet<>(request.getAmenities());
        String customerName = resolveCustomerName(profile);

        return Reservation.builder()
                .customerName(customerName)
                .customerEmail(profile != null ? profile.email() : null)
                .routeId(request.getRouteId())
                .tripId(request.getTripId())
                .ticketType(request.getTicketType())
                .busNumber(request.getBusNumber())
                .seatNumber(request.getSeatNumber())
                .boardingStop(request.getBoardingStop())
                .dropoffStop(request.getDropoffStop())
                .asset(request.getAsset())
                .startAt(request.getStartAt())
                .endAt(request.getEndAt())
                .boardingTime(request.getBoardingTime())
                .partySize(request.getPartySize())
                .driverId(request.getDriverId())
                .driverLicenseNumber(request.getDriverLicenseNumber())
                .busDepot(request.getBusDepot())
                .terminalGate(request.getTerminalGate())
                .languagePreference(request.getLanguagePreference())
                .paymentMethod(request.getPaymentMethod())
                .routeCode(request.getRouteCode())
                .ccnNumber(request.getCcnNumber())
                .authorizationId(request.getAuthorizationId())
                .priorityStatus(request.getPriorityStatus())
                .securityCheckStatus(request.getSecurityCheckStatus())
                .passengerIdNumber(request.getPassengerIdNumber())
                .passportScanRef(request.getPassportScanRef())
                .amenities(amenities)
                .notes(request.getNotes())
                .currency(request.getCurrency())
                .boardingStatus(request.getBoardingStatus())
                .status(ReservationStatus.PENDING)
                .build();
    }

    private String resolveCustomerName(AuthProfile profile) {
        if (profile == null) {
            return null;
        }
        if (StringUtils.hasText(profile.fullName())) {
            return profile.fullName();
        }
        if (StringUtils.hasText(profile.email())) {
            return profile.email();
        }
        return profile.id();
    }

    public ReservationResponse toResponse(Reservation reservation) {
        return ReservationResponse.builder()
                .id(reservation.getId())
                .customerName(reservation.getCustomerName())
                .customerEmail(reservation.getCustomerEmail())
                .routeId(reservation.getRouteId())
                .tripId(reservation.getTripId())
                .ticketType(reservation.getTicketType())
                .busNumber(reservation.getBusNumber())
                .seatNumber(reservation.getSeatNumber())
                .boardingStop(reservation.getBoardingStop())
                .dropoffStop(reservation.getDropoffStop())
                .asset(reservation.getAsset())
                .startAt(reservation.getStartAt())
                .endAt(reservation.getEndAt())
                .boardingTime(reservation.getBoardingTime())
                .partySize(reservation.getPartySize())
                .driverId(reservation.getDriverId())
                .driverLicenseNumber(reservation.getDriverLicenseNumber())
                .busDepot(reservation.getBusDepot())
                .terminalGate(reservation.getTerminalGate())
                .languagePreference(reservation.getLanguagePreference())
                .paymentMethod(reservation.getPaymentMethod())
                .routeCode(reservation.getRouteCode())
                .ccnNumber(reservation.getCcnNumber())
                .authorizationId(reservation.getAuthorizationId())
                .priorityStatus(reservation.getPriorityStatus())
                .securityCheckStatus(reservation.getSecurityCheckStatus())
                .passengerIdNumber(reservation.getPassengerIdNumber())
                .passportScanRef(reservation.getPassportScanRef())
                .amenities(reservation.getAmenities())
                .notes(reservation.getNotes())
                .currency(reservation.getCurrency())
                .boardingStatus(reservation.getBoardingStatus())
                .status(reservation.getStatus())
                .cancellationReason(reservation.getCancellationReason())
                .createdAt(reservation.getCreatedAt())
                .updatedAt(reservation.getUpdatedAt())
                .build();
    }
}
