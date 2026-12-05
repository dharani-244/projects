package com.example.photo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.photo.DAO.PackageDAO;
import com.example.photo.Model.Packages;
@Service 
public class PackageService {
    private final PackageDAO dao;
    public PackageService(PackageDAO dao){
        this.dao=dao;
    
    }   
    public Packages addPackages(Packages packages){
        return dao.savePackage(packages);
    } 
    public List<Packages> getAllpackage(){
        return dao.getAllPackages();
    }
    public Packages getPackById(Long packageId){
        return dao.getPackageById(packageId);
    }
    public Packages updatePackages(Long packageId,Packages packages){
        return dao.updatPackages(packageId, packages);
    }
    public void deleteId(Long packageId){
        dao.deletePackageById(packageId);
    }
}
