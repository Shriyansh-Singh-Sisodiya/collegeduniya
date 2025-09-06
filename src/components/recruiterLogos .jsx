import React from "react";

const recruiterLogos = [
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXeX5xAxuzgT_qLjwCDMDlEM6j9SPmHGPu4yAH3AXZq25xlE_QiSK3JGEFc_rEBPQhUcE9r2UhmLcAvgaWKA55W-0ewJ__8pxfHSuITNvwthIW6ZkyJbaMoZm5arTF6uJ31QwJ3pkA?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXfANlAU8yA5mbYKdQv_PdyA-LOH1oa-T8JqmUihrUr3fVVIgMygjRUDlfmjOLocHPh1zdhxaPE_k5xpZ4f9RFLR8trxBh79RgZq9xMyBqz7y1Bb8ZGhzapCJOp8brqc5Mb496WWwQ?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXeXsW6rvXdGmeH23OJmXH-SjvIm2nDWtw2pZREpJjFM293urc2qudVSzXqjvpn4C2vVaL2R7ldiIbmJnN35szmgUrvjtJFVtPLCV8oyHvZ1RqjxBJIQh_3H2JaJU5rJBvlsCvHx?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXe4Rkq9BzKbzNP7fd5Xwqy0w4FPpBcugAEE7XUgCADScPXWC19gBkzLJoW9ZCJI2KxYfWwGYhsSioXLYg-7jXEL0TZ0c-yAF4QjPfCu9lVcdXUMOSH7CDG_zkXno1si4aycEfL3mg?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXf09OwIopqulKf02xRVIVGYDYRYMHo4oO4TzR1U8C6y_hN4AW3ToARu0nMmXcGN7XR1JvThHF0c7BB40DXX9AIV8J3EcopBBNyhn9TLsFzo0eI06TL_dM6gNwt8cQvm-bKCaEMh?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXcTi5TKfsKRCh8-c-Mf7CUmXWAvWoL-q34eJenXmx3L2AQ3S2luyzd6iSFkb82SoC8E7A9AqWjvhYIIjuDkB-o4IGfQOZNi1bZueHtSjrYRI-opPl1BMb-i-aVCcGxGKQdEK4i9sA?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXeza2Vny1zXuxRCdgq5GikZo9jhyBk78m3K2SMVQ_WaTewglnwAY4Rrps_95930YqhDPQelOvw3A5N6oSe6Tit8dZMrXfJnwHbOyIH1BmEHJJ3q3_N--ZdBfm4P60zkeUvWAWhb?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXdNnXb8lG7KHzJD27qfSqRpuoN_jyHarHWi6CGrmZw16BlUn2yetTLADELzUphuLUCEsoYBCB3OcWIM99UaXWtXsKPZqpQxxQQ-lr8VjTOWryCYnFawC1RBY4jlLOBbfYxpHspbqg?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXfcirnN3PHa6lxQ2VOni1NkmrLf5Cl8zPA5o6VEE_qcGlYJz9hUAitVlWzg4v0gMb5PLenlua_-dlUuPmGz-ImG3FjLj0_OC6_FNECrMMiW9gRG9J25JdPIjPvYZUY3Mq_2bCW_LA?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXdrdIaUbD5rpa0I3_ZnrKnU1Z7TzlhhSF0T-9WRUPuS6vC82v8_pk0ObH1Zt5wzN05dMYC4m_dhnCfSOdvOyU4qaNSZ3bDtNgrLuQQCiacxvodLN5a2tFIhFDl6Yb1dLEng4CBqjA?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXdEQ0M_gSaA7gdC1h7WgQBSGf9CHAsyTMkZkuTFzjiEqWRDd3BkALQjEPXXNO4uI-K5ODSO3dz3z0P2eUDkufeOxzemiR3yRUfhAQVvvsWqW-J7_fnTeAMXUfg-IOJt1FZk83o6?key=q44gvh78_OZy2DBn6-nbYA",
  "https://lh7-rt.googleusercontent.com/docsz/AD_4nXc39tXQxYMRV-KcDTG5TWj9Kt8BMj40MMVrs1-nUYqoCTSj-BhMpS8a7ST1qQc9OA17qDwOIJ3t6T6D4MiWBr-LXpQ1oyUaZUGiPSrUra-VgEwVs327gutKiUv2REomso49keEGrQ?key=q44gvh78_OZy2DBn6-nbYA"
];

const TopRecruiters = () => {
  return (
    <div className="p-6">
      <h5 className="text font-bold bg-blue-100 text-center mb-6">Top Recruiters</h5>
      <div className="grid grid-cols-4 gap-6 border-2 border-gray-300 p-4">
        {recruiterLogos.map((logo, index) => (
          <div
            key={index}
            className="flex justify-center items-center border-2 border-gray-300 p-4"
          >
            <img
              src={logo}
              alt={`recruiter-${index}`}
              className="w-full h-20 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopRecruiters;
