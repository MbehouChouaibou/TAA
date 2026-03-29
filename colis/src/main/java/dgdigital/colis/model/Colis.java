package dgdigital.colis.model;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "colis", uniqueConstraints = {
        @UniqueConstraint(name = "uc_colis_tracking", columnNames = { "tracking_number" })
})
public class Colis {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @NotBlank(message = "Tracking number is required.")
    @Column(nullable = false, unique = true, name = "tracking_number")
    private String trackingNumber;

    @NotBlank(message = "Sender name is required.")
    @Column(nullable = false, name = "sender_name")
    private String senderName;

    @NotBlank(message = "Sender phone is required.")
    @Column(nullable = false, name = "sender_phone")
    private String senderPhone;

    @Email(message = "Sender email must be valid.")
    @NotBlank(message = "Sender email is required.")
    @Column(nullable = false, name = "sender_email")
    private String senderEmail;

    @NotBlank(message = "Recipient name is required.")
    @Column(nullable = false, name = "recipient_name")
    private String recipientName;

    @NotBlank(message = "Recipient phone is required.")
    @Column(nullable = false, name = "recipient_phone")
    private String recipientPhone;

    @Email(message = "Recipient email must be valid.")
    @NotBlank(message = "Recipient email is required.")
    @Column(nullable = false, name = "recipient_email")
    private String recipientEmail;

    @NotBlank(message = "Origin is required.")
    @Column(nullable = false)
    private String origin;

    @NotBlank(message = "Destination is required.")
    @Column(nullable = false)
    private String destination;

    @NotBlank(message = "Contents summary is required.")
    @Column(nullable = false, name = "contents_summary")
    private String contentsSummary;

    @Positive(message = "Weight must be positive.")
    @NotNull(message = "Weight is required.")
    @Column(nullable = false, name = "weight_kg", precision = 10, scale = 3)
    private BigDecimal weightKg;

    @PositiveOrZero(message = "Declared value cannot be negative.")
    @Column(nullable = false, name = "declared_value", precision = 19, scale = 2)
    private BigDecimal declaredValue = BigDecimal.ZERO;

    @PositiveOrZero(message = "Shipping fee cannot be negative.")
    @Column(nullable = false, name = "shipping_fee", precision = 19, scale = 2)
    private BigDecimal shippingFee = BigDecimal.ZERO;

    @NotBlank(message = "Currency is required.")
    @Column(nullable = false, length = 3)
    private String currency = "XAF";

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ParcelStatus status = ParcelStatus.PENDING;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DeliveryPriority priority = DeliveryPriority.NORMAL;

    @Column(name = "current_location")
    private String currentLocation;

    @Column(name = "expected_delivery_at")
    private LocalDateTime expectedDeliveryAt;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "colis_handling_instructions", joinColumns = @JoinColumn(name = "colis_id"))
    @Column(name = "instruction", nullable = false)
    private Set<String> handlingInstructions = new LinkedHashSet<>();

    @Column(columnDefinition = "TEXT")
    private String notes;

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getTrackingNumber() {
        return trackingNumber;
    }

    public void setTrackingNumber(String trackingNumber) {
        this.trackingNumber = trackingNumber;
    }

    public String getSenderName() {
        return senderName;
    }

    public void setSenderName(String senderName) {
        this.senderName = senderName;
    }

    public String getSenderPhone() {
        return senderPhone;
    }

    public void setSenderPhone(String senderPhone) {
        this.senderPhone = senderPhone;
    }

    public String getSenderEmail() {
        return senderEmail;
    }

    public void setSenderEmail(String senderEmail) {
        this.senderEmail = senderEmail;
    }

    public String getRecipientName() {
        return recipientName;
    }

    public void setRecipientName(String recipientName) {
        this.recipientName = recipientName;
    }

    public String getRecipientPhone() {
        return recipientPhone;
    }

    public void setRecipientPhone(String recipientPhone) {
        this.recipientPhone = recipientPhone;
    }

    public String getRecipientEmail() {
        return recipientEmail;
    }

    public void setRecipientEmail(String recipientEmail) {
        this.recipientEmail = recipientEmail;
    }

    public String getOrigin() {
        return origin;
    }

    public void setOrigin(String origin) {
        this.origin = origin;
    }

    public String getDestination() {
        return destination;
    }

    public void setDestination(String destination) {
        this.destination = destination;
    }

    public String getContentsSummary() {
        return contentsSummary;
    }

    public void setContentsSummary(String contentsSummary) {
        this.contentsSummary = contentsSummary;
    }

    public BigDecimal getWeightKg() {
        return weightKg;
    }

    public void setWeightKg(BigDecimal weightKg) {
        this.weightKg = weightKg;
    }

    public BigDecimal getDeclaredValue() {
        return declaredValue;
    }

    public void setDeclaredValue(BigDecimal declaredValue) {
        this.declaredValue = declaredValue;
    }

    public BigDecimal getShippingFee() {
        return shippingFee;
    }

    public void setShippingFee(BigDecimal shippingFee) {
        this.shippingFee = shippingFee;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public ParcelStatus getStatus() {
        return status;
    }

    public void setStatus(ParcelStatus status) {
        this.status = status;
    }

    public DeliveryPriority getPriority() {
        return priority;
    }

    public void setPriority(DeliveryPriority priority) {
        this.priority = priority;
    }

    public String getCurrentLocation() {
        return currentLocation;
    }

    public void setCurrentLocation(String currentLocation) {
        this.currentLocation = currentLocation;
    }

    public LocalDateTime getExpectedDeliveryAt() {
        return expectedDeliveryAt;
    }

    public void setExpectedDeliveryAt(LocalDateTime expectedDeliveryAt) {
        this.expectedDeliveryAt = expectedDeliveryAt;
    }

    public Set<String> getHandlingInstructions() {
        return handlingInstructions;
    }

    public void setHandlingInstructions(Set<String> handlingInstructions) {
        this.handlingInstructions = handlingInstructions;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
