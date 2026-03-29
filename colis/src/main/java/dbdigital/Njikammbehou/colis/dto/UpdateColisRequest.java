package dbdigital.Njikammbehou.colis.dto;

import dbdigital.Njikammbehou.colis.model.ParcelType;
import dbdigital.Njikammbehou.colis.model.PaymentMethod;
import dbdigital.Njikammbehou.colis.model.PaymentStatus;
import dbdigital.Njikammbehou.colis.model.ServiceLevel;
import dbdigital.Njikammbehou.colis.model.ShipmentPriority;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

public record UpdateColisRequest(
        String customerReference,
        @NotBlank(message = "Parcel description is required.") String parcelDescription,
        @NotNull(message = "Parcel type is required.") ParcelType parcelType,
        ServiceLevel serviceLevel,
        PaymentMethod paymentMethod,
        PaymentStatus paymentStatus,
        ShipmentPriority priority,
        @Valid @NotNull(message = "Sender information is required.") ContactInfoDto sender,
        @Valid @NotNull(message = "Recipient information is required.") ContactInfoDto recipient,
        @Valid @NotNull(message = "Pickup address is required.") AddressDto pickupAddress,
        @Valid @NotNull(message = "Delivery address is required.") AddressDto deliveryAddress,
        @Valid ParcelDimensionsDto dimensions,
        @NotNull(message = "Weight is required.") @Positive(message = "Weight must be positive.") BigDecimal weightKg,
        @Positive(message = "Package count must be positive.") Integer packageCount,
        Boolean fragile,
        Boolean perishable,
        Boolean sealed,
        Boolean insured,
        Boolean requiresSignature,
        Boolean cashOnDelivery,
        @PositiveOrZero(message = "Declared value cannot be negative.") BigDecimal declaredValue,
        @PositiveOrZero(message = "Shipping fee cannot be negative.") BigDecimal shippingFee,
        @PositiveOrZero(message = "Insurance fee cannot be negative.") BigDecimal insuranceFee,
        @PositiveOrZero(message = "Cash on delivery amount cannot be negative.") BigDecimal codAmount,
        String departureAgencyCode,
        String departureAgencyName,
        String arrivalAgencyCode,
        String arrivalAgencyName,
        UUID tripId,
        String routeName,
        String busNumber,
        String recipientIdNumber,
        LocalDateTime requestedPickupAt,
        LocalDateTime estimatedPickupAt,
        LocalDateTime estimatedDeliveryAt,
        Set<String> handlingInstructions,
        String notes
) {
}
