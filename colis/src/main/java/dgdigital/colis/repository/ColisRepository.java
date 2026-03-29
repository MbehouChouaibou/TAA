package dgdigital.colis.repository;

import dgdigital.colis.model.Colis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ColisRepository extends JpaRepository<Colis, UUID> {

    Optional<Colis> findByTrackingNumber(String trackingNumber);
}
