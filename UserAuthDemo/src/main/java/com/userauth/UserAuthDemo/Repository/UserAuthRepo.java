package com.userauth.UserAuthDemo.Repository;

import com.userauth.UserAuthDemo.Model.UserDetail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserAuthRepo extends JpaRepository<UserDetail,Integer> {
    boolean existsByEmail(String email);
    UserDetail findByEmail(String email);
}
