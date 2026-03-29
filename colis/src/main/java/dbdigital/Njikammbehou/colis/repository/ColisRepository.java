package dbdigital.Njikammbehou.colis.repository;

import dbdigital.Njikammbehou.colis.model.Colis;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface ColisRepository extends JpaRepository<Colis, UUID> {

    Optional<Colis> findByTrackingNumber(String trackingNumber);

    boolean existsByTrackingNumber(String trackingNumber);

    boolean existsByLabelCode(String labelCode);
}
