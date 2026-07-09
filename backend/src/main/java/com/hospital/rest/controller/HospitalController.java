package com.hospital.rest.controller;

import java.security.Timestamp;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.hospital.rest.model.entity.Hospital;
import com.hospital.rest.responseapi.ResponseApi;
import com.hospital.rest.service.HospitalService;
@CrossOrigin(origins = {"http://localhost:5173"})
@RequestMapping("/hospital") 
@RestController
public class HospitalController {
	@Autowired
	HospitalService hospitalService;
@PostMapping("/savedetails")
public ResponseEntity<Hospital> savealldetails(@RequestBody Hospital hospital){
	Hospital response =hospitalService.save(hospital);
	return ResponseEntity.status(HttpStatus.CREATED).header("Info", "ho gya").body(response);
}

//save multi
@PostMapping("/savemulti")
public ResponseEntity<List<Hospital>> saveall(@RequestBody List<Hospital> hospital){
	List<Hospital> hospitals =hospitalService.savemulti(hospital);
	return ResponseEntity.status(HttpStatus.OK).header("info", "ohk").body(hospitals);
	
	
}

// get all 
@GetMapping("getdetails")
public ResponseEntity<List<Hospital>>getAllDetails(){
	List<Hospital> hospitals =hospitalService.getAll();
	return ResponseEntity.status(HttpStatus.OK).header("Info", "Found all hospitals ").body(hospitals);
}

//get by id 
@GetMapping("/getbyid/{id}")
  public ResponseEntity<?>getById(@PathVariable("id") Long id){
	Optional<Hospital> hospital =hospitalService.findById(id);
	if (hospital.isPresent()) {
		return ResponseEntity.status(HttpStatus.OK).header("info", "ohk").body(hospital);
	}
	else {
		ResponseApi responseApi =new ResponseApi();
		responseApi.setError("Not Found");
		responseApi.setStatus(HttpStatus.NOT_FOUND.value());
		responseApi.setTimestamp(LocalDateTime.now());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
	}
}
// get hospitals with rating grater than specific value

@GetMapping("/gethospitalgratervalue/rating/{grater}")
public ResponseEntity<?> graterThanSpecificValue(@PathVariable("grater")int grater){
	List<Hospital> hospitals =hospitalService.getGraterThanRating(grater);
   if(hospitals!=null && !hospitals.isEmpty()) {
	   
			return ResponseEntity.status(HttpStatus.OK).header("info", "ohk").body(hospitals);
   }
   else {
	   ResponseApi responseApi =new ResponseApi();
		responseApi.setError("Not Found");
		responseApi.setStatus(HttpStatus.NOT_FOUND.value());
		responseApi.setTimestamp(LocalDateTime.now());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
   }
}

// get hospitals with less than specific valus
@GetMapping("/getlessthanvalue/rating/{less}")
public ResponseEntity<?> lessThanSpecificValue(@PathVariable("less")int less){
	List<Hospital>hospitals =hospitalService.getLessThanRating(less);
	 if(hospitals!=null && !hospitals.isEmpty()) {
		   
			return ResponseEntity.status(HttpStatus.OK).header("info", "ohk").body(hospitals);
}
else {
	   ResponseApi responseApi =new ResponseApi();
		responseApi.setError("Not Found");
		responseApi.setStatus(HttpStatus.NOT_FOUND.value());
		responseApi.setTimestamp(LocalDateTime.now());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
}
	
}

// find by location And Name means both are true
@GetMapping("/locationandname/{name}/{location}")
public ResponseEntity<?>getByLocationAndName(@PathVariable("name")String name,
		@PathVariable("location")String location){
	List<Hospital> hospitals =hospitalService.findUseLocationAndName(name,location);
	 if(hospitals!=null && !hospitals.isEmpty()) {
		   
			return ResponseEntity.status(HttpStatus.OK).header("info", "ohk").body(hospitals);
}
else {
	   ResponseApi responseApi =new ResponseApi();
		responseApi.setError("Not Found");
		responseApi.setStatus(HttpStatus.NOT_FOUND.value());
		responseApi.setTimestamp(LocalDateTime.now());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
}
	
}

// get name Or Location means At one are true
@GetMapping("locationorname/{name}/{location}")
public ResponseEntity<?> getBynameOrLocation(@PathVariable("name")String name,
		@PathVariable("location")String location){
	List<Hospital>hospitals =hospitalService.getByNameOrLocation(name,location);
	 if(hospitals!=null && !hospitals.isEmpty()) {
		   
			return ResponseEntity.status(HttpStatus.OK).header("info", "ohk").body(hospitals);
}
else {
	   ResponseApi responseApi =new ResponseApi();
		responseApi.setError("Not Found");
		responseApi.setStatus(HttpStatus.NOT_FOUND.value());
		responseApi.setTimestamp(LocalDateTime.now());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
}
}





// get by location

@GetMapping("/getlocation/{location}")
public ResponseEntity<?> getALlbyLocation(@PathVariable("location") String location){
	List<Hospital> hospitals =hospitalService.getbyLocation(location);
	 if(hospitals!=null && !hospitals.isEmpty()) {
		   
			return ResponseEntity.status(HttpStatus.OK).header("info", "ohk").body(hospitals);
}
else {
	   ResponseApi responseApi =new ResponseApi();
		responseApi.setError("Not Found");
		responseApi.setStatus(HttpStatus.NOT_FOUND.value());
		responseApi.setTimestamp(LocalDateTime.now());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
}
}

// get the hospital with in the range with rating using JPQl
@GetMapping("/inlocationandrange/{location}/{min}/{max}")
public ResponseEntity<?> gethospitalinrange(@PathVariable("location")String location,@PathVariable("min") int min ,@PathVariable("max") int max){
	List<Hospital>hospitals =hospitalService.findRangeJPQL(location,min,max);
	if(hospitals!=null && !hospitals.isEmpty()) {
		   
		return ResponseEntity.status(HttpStatus.OK).header("info", "ohk").body(hospitals);
}
else {
   ResponseApi responseApi =new ResponseApi();
	responseApi.setError("Not Found");
	responseApi.setStatus(HttpStatus.NOT_FOUND.value());
	responseApi.setTimestamp(LocalDateTime.now());
	return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
}
}

//get in assending order by sql
@GetMapping("hospitals/sort-by-rating")
public ResponseEntity<?> getHospitalsInSorting(){
	List<Hospital> hospitals = hospitalService.hospitalONAssending();
	if(hospitals!=null && !hospitals.isEmpty()) {
		   
		return ResponseEntity.status(HttpStatus.OK).header("info", "ohk").body(hospitals);
}
else {
   ResponseApi responseApi =new ResponseApi();
	responseApi.setError("Not Found");
	responseApi.setStatus(HttpStatus.NOT_FOUND.value());
	responseApi.setTimestamp(LocalDateTime.now());
	return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
}
}


//for min max rate
@GetMapping("/rating/{minrating}/{maxrating}")
public ResponseEntity<List<Hospital>> getbyrating(@PathVariable("minrating")int minrating
		                                           ,@PathVariable("maxrating")int maxrating){
	List<Hospital>hospitals = hospitalService.getByRating(minrating,maxrating);
	return ResponseEntity.status(HttpStatus.OK).
			header("info", "geting the hospitlas"+minrating+"to"+maxrating).body(hospitals);
}
//get by name
@GetMapping("/getbyname/{name}")
public ResponseEntity<?> getttingbyname(@PathVariable("name")String name){
	List<Hospital> hospitals =hospitalService.getByName(name);
	if(!hospitals.isEmpty()) {
		return ResponseEntity.status(HttpStatus.OK).header("info", "hospitals found").body(hospitals);
	}
	else {
		ResponseApi responseApi =new ResponseApi();
		responseApi.setError("Not Found");
		responseApi.setStatus(HttpStatus.NOT_FOUND.value());
		responseApi.setTimestamp(LocalDateTime.now());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
	}
}

// for delete
@DeleteMapping("/deleteby/{id}")
public ResponseEntity<Hospital>deletebyid(@PathVariable("id") long id){
	boolean deletedhospital = hospitalService.delete(id);
	if(deletedhospital) {
		return ResponseEntity.status(HttpStatus.NO_CONTENT).header("info", "data Deleted").build();
	}
	return ResponseEntity.status(HttpStatus.NOT_FOUND).header("info","not found").build();
}
// Delete by using email
@DeleteMapping("/delete/hospital/email/{email}")
public ResponseEntity<?>deletbymail(@PathVariable("email")String email){
   hospitalService.deleteUsingEmail(email);
	
		return ResponseEntity.status(HttpStatus.NO_CONTENT).header("info", "data Deleted").build();
	
	}

/// delete by rating between 
@DeleteMapping("/delete/rating/{min}/{max}")
public ResponseEntity<?>deletedinrange(
		@PathVariable("min") int min,
		@PathVariable("max") int max){
 int  isdeleted=hospitalService.deleteRating(min,max);
 System.out.println(isdeleted);
 if(isdeleted>0) {
	 return ResponseEntity.status(HttpStatus.NO_CONTENT).header("info", "data Deleted").build();
 }
 else {
	 ResponseApi responseApi =new ResponseApi();
		responseApi.setError("Not Found");
		responseApi.setStatus(HttpStatus.NOT_FOUND.value());
		responseApi.setTimestamp(LocalDateTime.now());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
 }
}
// delete ratign grater than 
@DeleteMapping("/delete/rating/graterrating/{gRating}")
public ResponseEntity<?>deleteUsingRating(@PathVariable("gRating") int gRating){
	int isdeleted=hospitalService.deleteGreaterRating(gRating);
	if(isdeleted>0) {
		 return ResponseEntity.status(HttpStatus.NO_CONTENT).header("info", "data Deleted").build();
	}
	
		 else {
			 ResponseApi responseApi =new ResponseApi();
				responseApi.setError("Not Found");
				responseApi.setStatus(HttpStatus.NOT_FOUND.value());
				responseApi.setTimestamp(LocalDateTime.now());
				return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
		 }
	}
// delete rating greater than and location 
@DeleteMapping("/delete-by-rating-and-location/{gRating}/{location}")
public ResponseEntity<?> deleteUsingRatingAndLocation(
		@PathVariable("gRating")int gRating,@PathVariable("location")String location){
	int isdeleted=hospitalService.deleteGreaterRatingAndLocation(gRating, location);
	if(isdeleted>0) {
		 return ResponseEntity.status(HttpStatus.NO_CONTENT).header("info", "data Deleted").build();
	}else {
		 ResponseApi responseApi =new ResponseApi();
			responseApi.setError("Not Found");
			responseApi.setStatus(HttpStatus.NOT_FOUND.value());
			responseApi.setTimestamp(LocalDateTime.now());
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
	 }
}

//Delete All
@DeleteMapping("/deleteAll")
public ResponseEntity<Hospital> DeletingAll(){
	hospitalService.deletedAll();
	return ResponseEntity.status(HttpStatus.NO_CONTENT).header("idfo","Deleted all").build();
}

// for update
@PutMapping("/uptate/{id}")
public ResponseEntity<?>updtatebyid(@PathVariable("id") long id, @RequestBody Hospital hospital){
	Optional<Hospital>hp =hospitalService.updated(id,hospital);
	if(hp.isPresent()) {
		return ResponseEntity.status(HttpStatus.CREATED).header("info", "udate ho gya").body(hp);
	}
	else {
		ResponseApi responseApi =new ResponseApi();
		responseApi.setError("Not Found");
		responseApi.setStatus(HttpStatus.NOT_FOUND.value());
		responseApi.setTimestamp(LocalDateTime.now());
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(responseApi);
	}
}


//update by patch
@PatchMapping("/update/{id}")
public ResponseEntity<Hospital> updateHospital(@PathVariable Long id, @RequestBody Map<String, Object> updates) {
    Optional<Hospital> updatedHospital = hospitalService.upSpecific(id, updates);
    
    if (updatedHospital.isPresent()) {
        return ResponseEntity.ok(updatedHospital.get());
    } else {
        return ResponseEntity.notFound().build();
    }
}



}


