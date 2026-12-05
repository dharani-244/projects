package com.example.photo.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Packages {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long package_id;

    private String package_name;
    private String event_type;
    private String photographer_name;
    private Integer duration_hours;
    private Double package_price;
    private Integer edited_photos_count;
    private String package_description;

    public Packages() {
    }

    public Long getPackage_id() {
        return package_id;
    }

    public void setPackage_id(Long package_id) {
        this.package_id = package_id;
    }

    public String getPackage_name() {
        return package_name;
    }

    public void setPackage_name(String package_name) {
        this.package_name = package_name;
    }

    public String getEvent_type() {
        return event_type;
    }

    public void setEvent_type(String event_type) {
        this.event_type = event_type;
    }

    public String getPhotographer_name() {
        return photographer_name;
    }

    public void setPhotographer_name(String photographer_name) {
        this.photographer_name = photographer_name;
    }

    public Integer getDuration_hours() {
        return duration_hours;
    }

    public void setDuration_hours(Integer duration_hours) {
        this.duration_hours = duration_hours;
    }

    public Double getPackage_price() {
        return package_price;
    }

    public void setPackage_price(Double package_price) {
        this.package_price = package_price;
    }

    public Integer getEdited_photos_count() {
        return edited_photos_count;
    }

    public void setEdited_photos_count(Integer edited_photos_count) {
        this.edited_photos_count = edited_photos_count;
    }

    public String getPackage_description() {
        return package_description;
    }

    public void setPackage_description(String package_description) {
        this.package_description = package_description;
    }
}