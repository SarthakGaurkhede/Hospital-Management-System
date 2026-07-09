package com.hospital.rest.responseapi;

import java.security.Timestamp;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
@NoArgsConstructor
@AllArgsConstructor
@Data
public class ResponseApi {
  private int status;
  private String error;
  private LocalDateTime timestamp;
	
}
