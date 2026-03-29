package njikammbehou.test.dbdigitalg.reservation.manifest;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ManifestRepository extends JpaRepository<ManifestEntry, UUID> {

    List<ManifestEntry> findByTripIdOrderBySeatNumber(UUID tripId);
}
