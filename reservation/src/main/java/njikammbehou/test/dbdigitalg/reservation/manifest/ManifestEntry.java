package njikammbehou.test.dbdigitalg.reservation.manifest;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.Table;
import jakarta.persistence.Version;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.With;
import njikammbehou.test.dbdigitalg.reservation.model.BoardingStatus;
import njikammbehou.test.dbdigitalg.reservation.model.PriorityStatus;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "manifest_entries", indexes = @Index(name = "idx_manifest_trip", columnList = "trip_id"))
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@With
public class ManifestEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "reservation_id", nullable = false)
    private UUID reservationId;

    @Column(name = "trip_id", nullable = false)
    private UUID tripId;

    private String customerName;

    private String customerEmail;

    private String seatNumber;

    @Column(name = "boarding_stop")
    private String boardingStop;

    @Column(name = "dropoff_stop")
    private String dropoffStop;

    private String busNumber;

    private String asset;

    @Column(name = "start_at")
    private LocalDateTime startAt;

    @Column(name = "end_at")
    private LocalDateTime endAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "boarding_status")
    private BoardingStatus boardingStatus;

    @Enumerated(EnumType.STRING)
    @Column(name = "priority_status")
    private PriorityStatus priorityStatus;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @Version
    private Long version;
}
