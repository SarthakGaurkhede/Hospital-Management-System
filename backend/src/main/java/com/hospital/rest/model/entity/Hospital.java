package com.hospital.rest.model.entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@Data
@AllArgsConstructor

@Entity
public class Hospital {
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;
private String name;
private String location;
private int rating;
private String email;
private long mobile;
@OneToOne(cascade = CascadeType.ALL)
@JoinColumn(name="address_id")
private Address address;
@OneToMany(cascade = CascadeType.ALL)
@JoinColumn(name="doctor_id")
private List<Doctor> doctors;

}
