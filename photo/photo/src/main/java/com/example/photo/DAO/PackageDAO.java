package com.example.photo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.photo.Model.Packages;
import com.example.photo.Repository.PackagesRepository;
@Component 
public class PackageDAO {
    private final PackagesRepository repository;
    public PackageDAO(PackagesRepository repository){
        this.repository=repository;
    }
    public Packages  savePackage(Packages packages){
        return repository.save(packages);
    }
    public List<Packages> getAllPackages(){
        return repository.findAll();
    }
    public Packages getPackageById(Long packageId){
        return repository.findById(packageId).orElseThrow();
    }
    public Packages updatPackages(Long packageId,Packages packages){
        Packages old=repository.findById(packageId).orElseThrow();
        old.setPackage_name(packages.getPackage_name());
        old.setEvent_type(packages.getEvent_type());
        old.setPhotographer_name(packages.getPhotographer_name());
        old.setDuration_hours(packages.getDuration_hours());
        old.setPackage_price(packages.getPackage_price());
        old.setEdited_photos_count(packages.getEdited_photos_count());
        old.setPackage_description(packages.getPackage_description());
        return repository.save(old);

    }
    public void deletePackageById(Long packageId){
        repository.deleteById(packageId);
    }
}
