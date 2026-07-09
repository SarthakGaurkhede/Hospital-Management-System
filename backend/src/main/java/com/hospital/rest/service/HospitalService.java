package com.hospital.rest.service;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.hospital.rest.model.entity.Hospital;
import com.hospital.rest.repository.HospitalRepository;

@Service
public class HospitalService {
	@Autowired
	HospitalRepository hospitalRepository;

	public Hospital save(Hospital hospital) {
		// TODO Auto-generated method stub
		return hospitalRepository.save(hospital);
	}

	public List<Hospital> getAll() {
		List<Hospital> hospitals =hospitalRepository.findAll();
		return hospitals;
	}

	public Optional<Hospital> findById(Long id) {
		// TODO Auto-generated method stub
		return  hospitalRepository.findById(id);
		
	}

	public List<Hospital> savemulti(List<Hospital>hospital) {
		// TODO Auto-generated method stub
		List<Hospital> hospitals =hospitalRepository.saveAll(hospital);
		
		return hospitals;
		
	}

	public List<Hospital> getbyLocation(String location) {
		List<Hospital> hospitals =hospitalRepository.findByLocation(location);
		
		return hospitals;
	}

	public List<Hospital> getByRating(int minrating, int maxrating) {
		// TODO Auto-generated method stub
		List<Hospital> hospitals = hospitalRepository.findByRatingBetween(minrating,maxrating);
		return hospitals;
	}

	public boolean delete(long id) {
		// TODO Auto-generated method stub
		if(hospitalRepository.existsById(id)) {
			hospitalRepository.deleteById(id);
			return true;
		}
		return false;
	}

	public Optional<Hospital> updated(long id, Hospital hospital) {
		// TODO Auto-generated method stub
		Optional<Hospital> hp = hospitalRepository.findById(id);
		if(hp.isPresent()) {
			Hospital existHospital =hp.get();
			existHospital.setEmail(hospital.getEmail());
			existHospital.setLocation(hospital.getLocation());
			existHospital.setMobile(hospital.getMobile());
			existHospital.setName(hospital.getName());
			existHospital.setRating(hospital.getRating());
			return Optional.of(existHospital);
		}
		return hp;
	}

	public List<Hospital> getByName(String name) {
		
		
			List<Hospital> hospitals =hospitalRepository.findByName(name);
			return hospitals;
		
		
	}

	
	  public Optional<Hospital> upSpecific(Long id, Map<String, Object> updates) {
	        Optional<Hospital> existingHospitalOptional = hospitalRepository.findById(id);

	        if (existingHospitalOptional.isPresent()) {
	            Hospital existingHospital = existingHospitalOptional.get();

	            
	            if (updates.containsKey("email")) {
	                existingHospital.setEmail((String) updates.get("email"));
	            }
	            if (updates.containsKey("location")) {
	                existingHospital.setLocation((String) updates.get("location"));
	            }
	            if (updates.containsKey("name")) {
	                existingHospital.setName((String) updates.get("name"));
	            }
	            if (updates.containsKey("rating")) {
	                existingHospital.setRating((Integer) updates.get("rating"));
	            }

	          
	            return Optional.of(hospitalRepository.save(existingHospital));
	        }

	        return Optional.empty();  
	    }

	public void deletedAll() {
		
		hospitalRepository.deleteAll();
	}
	
	// get greter than specific rating

	public List<Hospital> getGraterThanRating(int rating) {
		return hospitalRepository.findByRatingGreaterThan(rating);
	}

	public List<Hospital> getLessThanRating(int less) {
	  return hospitalRepository.findByRatingLessThan(less);
	
	}
	// hospital using name and location

	public List<Hospital> findUseLocationAndName(String name, String location) {
		return hospitalRepository.findByNameAndLocation(name,location);
	}

	public List<Hospital> getByNameOrLocation(String name, String location) {
		
		return hospitalRepository.findByNameOrLocation(name,location); 
	}
// getting specific location using range of rating
	public List<Hospital> findRangeJPQL(String location, int min, int max) {
		return hospitalRepository.findInRatingAndLocation(location, min, max);
	}
// hospitals on assending order using native SQL Query
	public List<Hospital> hospitalONAssending() {
		return hospitalRepository.getHospitalsByAscendingOrder();
	}

	public void deleteUsingEmail(String email) {
	    
	        hospitalRepository.deleteByEmail(email);
	}

	public int  deleteRating(int min, int max) {
		 return hospitalRepository.deleteByRatingBetween(min, max);
	    	
	}
	// delete grater rating 

	public int deleteGreaterRating(int gRating) {
		
		return hospitalRepository.deleteByRatingGreaterThan(gRating);
	}

	public int deleteGreaterRatingAndLocation(int gRating, String location) {
		
		return hospitalRepository.deleteInRangeAndLocation( gRating,location);
	}

	
	

}

	
	

