package com.example.photo.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.photo.Model.Packages;
import com.example.photo.Service.PackageService;
@CrossOrigin(origins = "*")
@RestController

@RequestMapping("/api/photographypackages")
public class PackageController {

    private final PackageService service;

    public PackageController(PackageService service) {
        this.service = service;
    }

    @PostMapping
    public Packages addPackages(@RequestBody Packages packages) {
        return service.addPackages(packages);
    }

    @GetMapping
    public List<Packages> getAllpackage() {
        return service.getAllpackage();
    }

    @GetMapping("/{id}")
    public Packages getPackById(@PathVariable("id") Long packageId) {
        return service.getPackById(packageId);
    }

    @PutMapping("/{id}")
    public Packages updatePackages(
            @PathVariable("id") Long packageId,
            @RequestBody Packages packages) {

        return service.updatePackages(packageId, packages);
    }

    @DeleteMapping("/{id}")
    public String deleteId(@PathVariable("id") Long packageId) {
        service.deleteId(packageId);
        return "Deleted Successfully";
    }
}