package com.hospital.rest.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.hospital.rest.model.entity.Hospital;

import jakarta.transaction.Transactional;
@Repository
public interface HospitalRepository extends JpaRepository<Hospital, Long> {

	

	List<Hospital> findByLocation(String location);

	List<Hospital> findByRatingBetween(int minrating, int maxrating);

	List<Hospital> findByName(String name);

	boolean existsByName(String name);

	
	 List<Hospital> findByRatingGreaterThan(int rating);

	List<Hospital> findByRatingLessThan(int rating);

	List<Hospital> findByNameAndLocation(String name, String location);

	List<Hospital> findByNameOrLocation(String name, String location);

	
	@Query("SELECT h FROM Hospital h WHERE h.location = :location AND h.rating BETWEEN :min AND :max")
	List<Hospital> findInRatingAndLocation(
	    @Param("location") String location,
	    @Param("min") int min,
	    @Param("max") int max
	);

	@Query(value = "SELECT * FROM hospital ORDER BY rating ASC", nativeQuery = true)
	List<Hospital> getHospitalsByAscendingOrder();
   
	boolean existsByEmail(String email);

	@Transactional
	@Modifying
	void deleteByEmail(String email);
	@Transactional
	@Modifying
	int  deleteByRatingBetween(int min, int max);
	@Transactional
	@Modifying
	int deleteByRatingGreaterThan(int gRating);

	@Transactional
	@Modifying
	@Query("delete from Hospital h where h.location = :loc AND h.rating>:gRating")
	int deleteInRangeAndLocation(
			@Param("gRating") int gRating,@Param("loc")String loc);


	

}
