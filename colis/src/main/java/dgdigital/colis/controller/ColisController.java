package dgdigital.colis.controller;

import dgdigital.colis.dto.ColisDto;
import dgdigital.colis.service.ColisService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/colis")
public class ColisController {

    private final ColisService colisService;

    public ColisController(ColisService colisService) {
        this.colisService = colisService;
    }

    @GetMapping
    public ResponseEntity<List<ColisDto>> getAll() {
        return ResponseEntity.ok(colisService.findAll());
    }

    @PostMapping
    public ResponseEntity<ColisDto> create(@Valid @RequestBody ColisDto dto) {
        ColisDto saved = colisService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
