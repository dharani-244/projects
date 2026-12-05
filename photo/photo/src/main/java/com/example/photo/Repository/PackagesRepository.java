package com.example.photo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.photo.Model.Packages;
@Repository 
public interface PackagesRepository extends JpaRepository<Packages,Long> {
    
}
