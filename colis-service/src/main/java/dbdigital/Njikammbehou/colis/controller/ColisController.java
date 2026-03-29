package dbdigital.Njikammbehou.colis.controller;

import dbdigital.Njikammbehou.colis.dto.ColisResponse;
import dbdigital.Njikammbehou.colis.dto.CreateColisRequest;
import dbdigital.Njikammbehou.colis.dto.UpdateColisRequest;
import dbdigital.Njikammbehou.colis.dto.UpdateColisStatusRequest;
import dbdigital.Njikammbehou.colis.service.ColisService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/colis")
@Tag(name = "Colis", description = "Endpoints for parcel registration and tracking.")
@SecurityRequirement(name = "bearerAuth")
public class ColisController {

    private final ColisService colisService;

    public ColisController(ColisService colisService) {
        this.colisService = colisService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Register a new parcel shipment.")
    public ColisResponse create(@Valid @RequestBody CreateColisRequest request) {
        return colisService.create(request);
    }

    @GetMapping
    @Operation(summary = "List all registered parcel shipments.")
    public List<ColisResponse> findAll() {
        return colisService.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Find a parcel shipment by database identifier.")
    public ColisResponse findById(@PathVariable UUID id) {
        return colisService.findById(id);
    }

    @GetMapping("/tracking/{trackingNumber}")
    @Operation(summary = "Find a parcel shipment by tracking number.")
    public ColisResponse findByTrackingNumber(@PathVariable String trackingNumber) {
        return colisService.findByTrackingNumber(trackingNumber);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Replace the editable details of a parcel shipment.")
    public ColisResponse update(@PathVariable UUID id, @Valid @RequestBody UpdateColisRequest request) {
        return colisService.update(id, request);
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update the lifecycle status of a parcel shipment.")
    public ColisResponse updateStatus(@PathVariable UUID id, @Valid @RequestBody UpdateColisStatusRequest request) {
        return colisService.updateStatus(id, request);
    }
}
