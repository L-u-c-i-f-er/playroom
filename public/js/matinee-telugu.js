// Matinee's Telugu cinema deck, picked for Playroom: well-known people working since 2000.
// Each row: [reel, name, photo, photographer, licence, Wikimedia Commons file].
// Every photo is public domain or Creative Commons (or the Indian government's open licence), shown from Wikimedia Commons
// and credited in the game under Rules > Photo credits. No photo: the card shows the person's initials.
const MT_TELUGU = [
  ["Hero","Chiranjeevi","https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Chiranjeevi_at_ANR_Awards_2024_%28cropped%29.jpg/330px-Chiranjeevi_at_ANR_Awards_2024_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Chiranjeevi_at_ANR_Awards_2024_(cropped).jpg"],
  ["Hero","Balakrishna","https://upload.wikimedia.org/wikipedia/commons/6/65/Padma_Bhushan_Award_to_Shri_Nandamuri_Balakrishna_at_the_Rashtrapati_Bhavan_%28cropped%29.jpg","President's Secretariat","GODL-India","Padma_Bhushan_Award_to_Shri_Nandamuri_Balakrishna_at_the_Rashtrapati_Bhavan_(cropped).jpg"],
  ["Hero","Nagarjuna","https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Nagarjuna_Akkineni_at_ANR_Awards.jpg/330px-Nagarjuna_Akkineni_at_ANR_Awards.jpg","Bollywood Hungama","CC BY 3.0","Nagarjuna_Akkineni_at_ANR_Awards.jpg"],
  ["Hero","Venkatesh","https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Venkatesh_Daggubati_at_ANR_Awards.jpg/330px-Venkatesh_Daggubati_at_ANR_Awards.jpg","Bollywood Hungama","CC BY 3.0","Venkatesh_Daggubati_at_ANR_Awards.jpg"],
  ["Hero","Pawan Kalyan","https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Prime_Minister_of_Bharat%2C_Shri_Narendra_Damodardas_Modi_with_CM_Shri_Nara_Chandrababu_Naidu_%26_Deputy_CM_Shri_Pawan_Kalyan_%28cropped%29.jpg/330px-Prime_Minister_of_Bharat%2C_Shri_Narendra_Damodardas_Modi_with_CM_Shri_Nara_Chandrababu_Naidu_%26_Deputy_CM_Shri_Pawan_Kalyan_%28cropped%29.jpg","Prime Minister's Office","GODL-India","Prime_Minister_of_Bharat,_Shri_Narendra_Damodardas_Modi_with_CM_Shri_Nara_Chandrababu_Naidu_&_Deputy_CM_Shri_Pawan_Kalyan_(cropped).jpg"],
  ["Hero","Mahesh Babu","https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Mahesh_Babu_in_Spyder_%28cropped%29.jpg/330px-Mahesh_Babu_in_Spyder_%28cropped%29.jpg","http://www.princemahesh.com/ http://www.princemahesh.com/new/wp-content/gallery/spyder-sti","CC BY-SA 4.0","Mahesh_Babu_in_Spyder_(cropped).jpg"],
  ["Hero","Prabhas","https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Prabhas_by_Gage_Skidmore.jpg/330px-Prabhas_by_Gage_Skidmore.jpg","Gage Skidmore","CC BY-SA 3.0","Prabhas_by_Gage_Skidmore.jpg"],
  ["Hero","Jr NTR","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/NTR_Jr._%282026%29.jpg/330px-NTR_Jr._%282026%29.jpg","Wikisorter","CC BY 4.0","NTR_Jr._(2026).jpg"],
  ["Hero","Ram Charan","https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Ram_Charan_at_Game_Changer_trailer_launch.jpg/330px-Ram_Charan_at_Game_Changer_trailer_launch.jpg","Bollywood Hungama","CC BY 3.0","Ram_Charan_at_Game_Changer_trailer_launch.jpg"],
  ["Hero","Allu Arjun","https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/AA_New_%28cropped%29.jpg/330px-AA_New_%28cropped%29.jpg","Itsmerath","CC BY-SA 4.0","AA_New_(cropped).jpg"],
  ["Hero","Ravi Teja","https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Ravi_Teja_in_Dhamaka_promotions_2022_%28cropped%29.png/330px-Ravi_Teja_in_Dhamaka_promotions_2022_%28cropped%29.png","People Media Factory","CC BY 3.0","Ravi_Teja_in_Dhamaka_promotions_2022_(cropped).png"],
  ["Hero","Nani","https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Nani_at_an_interview_for_film_companion_%28cropped%29.png/330px-Nani_at_an_interview_for_film_companion_%28cropped%29.png","Film Companion South","CC BY 3.0","Nani_at_an_interview_for_film_companion_(cropped).png"],
  ["Hero","Vijay Deverakonda","https://upload.wikimedia.org/wikipedia/commons/8/84/Vijay_Devarakonda_snapped_during_Liger_promotions.jpg","Bollywood Hungama","CC BY 3.0","Vijay_Devarakonda_snapped_during_Liger_promotions.jpg"],
  ["Hero","Naga Chaitanya","https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Naga_Chaitanya_%28cropped%29.jpg/330px-Naga_Chaitanya_%28cropped%29.jpg","Winman Emotions","CC BY 4.0","Naga_Chaitanya_(cropped).jpg"],
  ["Hero","Gopichand","https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Gopichand.png/330px-Gopichand.png","Fata Fut News","CC BY 3.0","Gopichand.png"],
  ["Hero","Nithiin","https://upload.wikimedia.org/wikipedia/commons/0/04/Actor_Nithiin.png","Sakshi TV","CC BY 3.0","Actor_Nithiin.png"],
  ["Hero","Ram Pothineni","https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Ram_Pothineni_%28cropped%29.jpg/330px-Ram_Pothineni_%28cropped%29.jpg","Eshaangirri","CC BY-SA 4.0","Ram_Pothineni_(cropped).jpg"],
  ["Hero","Rana Daggubati","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Rana_Daggubati_by_Gage_Skidmore.jpg/330px-Rana_Daggubati_by_Gage_Skidmore.jpg","Gage Skidmore","CC BY-SA 3.0","Rana_Daggubati_by_Gage_Skidmore.jpg"],
  ["Heroine","Trisha","https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Trisha_Krishnan_at_PS1_pre_release_event_%283%29_%28cropped%29.jpg/330px-Trisha_Krishnan_at_PS1_pre_release_event_%283%29_%28cropped%29.jpg","Verghese TK","CC BY-SA 4.0","Trisha_Krishnan_at_PS1_pre_release_event_(3)_(cropped).jpg"],
  ["Heroine","Anushka Shetty","https://upload.wikimedia.org/wikipedia/commons/6/6f/Anushka_Shetty_first_look_Baahubali_2_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Anushka_Shetty_first_look_Baahubali_2_(cropped).jpg"],
  ["Heroine","Ileana D'Cruz","https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Ileana_D%27Cruz_grace_the_trailer_launch_of_Raid_%2816%29.jpg/330px-Ileana_D%27Cruz_grace_the_trailer_launch_of_Raid_%2816%29.jpg","Bollywood Hungama","CC BY 3.0","Ileana_D'Cruz_grace_the_trailer_launch_of_Raid_(16).jpg"],
  ["Heroine","Kajal Aggarwal","https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Kajal_Aggarwal_at_Bhagavanth_Kesari_Trailer_Launch_%281%29.jpg/330px-Kajal_Aggarwal_at_Bhagavanth_Kesari_Trailer_Launch_%281%29.jpg","Verghese TK","CC BY-SA 4.0","Kajal_Aggarwal_at_Bhagavanth_Kesari_Trailer_Launch_(1).jpg"],
  ["Heroine","Samantha","https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Samantha_at_Kushi_Musical_concert_%282%29_%28cropped%29.jpg/330px-Samantha_at_Kushi_Musical_concert_%282%29_%28cropped%29.jpg","Verghese TK","CC BY-SA 4.0","Samantha_at_Kushi_Musical_concert_(2)_(cropped).jpg"],
  ["Heroine","Tamannaah","https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Tamannaah_Bhatia_at_a_song_launch_from_the_film_Vedaa_%28cropped%29.jpg/330px-Tamannaah_Bhatia_at_a_song_launch_from_the_film_Vedaa_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Tamannaah_Bhatia_at_a_song_launch_from_the_film_Vedaa_(cropped).jpg"],
  ["Heroine","Rashmika Mandanna","https://upload.wikimedia.org/wikipedia/commons/4/4b/Rashmika-Mandanna_at_the_music_launch_of_Chhaava_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Rashmika-Mandanna_at_the_music_launch_of_Chhaava_(cropped).jpg"],
  ["Heroine","Sai Pallavi","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Sai_Pallavi_at_Ramayana_special_event_in_September_2026_%28cropped%29.jpg/330px-Sai_Pallavi_at_Ramayana_special_event_in_September_2026_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Sai_Pallavi_at_Ramayana_special_event_in_September_2026_(cropped).jpg"],
  ["Heroine","Ramya Krishnan","https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Ramya_Krishnan.jpg/330px-Ramya_Krishnan.jpg","Bollywood Hungama","CC BY 3.0","Ramya_Krishnan.jpg"],
  ["Heroine","Shriya Saran","https://upload.wikimedia.org/wikipedia/commons/7/7d/Shriya_Saran_at_walk_the_ramp_for_Lakshmi_Manchu%E2%80%99s_Teach_for_Change_9th_Annual_Fundraiser_Fashion_Show_2_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Shriya_Saran_at_walk_the_ramp_for_Lakshmi_Manchu’s_Teach_for_Change_9th_Annual_Fundraiser_Fashion_Show_2_(cropped).jpg"],
  ["Heroine","Genelia","https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Genelia_at_HDIL_India_Couture_Week.jpg/330px-Genelia_at_HDIL_India_Couture_Week.jpg","Bollywood Hungama","CC BY 3.0","Genelia_at_HDIL_India_Couture_Week.jpg"],
  ["Heroine","Nayanthara","https://upload.wikimedia.org/wikipedia/commons/f/fb/Nayanthara_in_2023_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Nayanthara_in_2023_(cropped).jpg"],
  ["Heroine","Shruti Haasan","https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Shruti_Haasan_at_the_special_screening_of_the_short_film_Devi_%2832%29.jpg/330px-Shruti_Haasan_at_the_special_screening_of_the_short_film_Devi_%2832%29.jpg","Bollywood Hungama","CC BY 3.0","Shruti_Haasan_at_the_special_screening_of_the_short_film_Devi_(32).jpg"],
  ["Heroine","Rakul Preet Singh","https://upload.wikimedia.org/wikipedia/commons/c/cd/Rakul_Preet_Singh_grace_the_Lokmat_Most_Stylish_Awards_2023_%282%29_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Rakul_Preet_Singh_grace_the_Lokmat_Most_Stylish_Awards_2023_(2)_(cropped).jpg"],
  ["Heroine","Pooja Hegde","https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Retro_audio_launch_-_Pooja_Hegde.jpg/330px-Retro_audio_launch_-_Pooja_Hegde.jpg","Shiva CK","CC BY-SA 4.0","Retro_audio_launch_-_Pooja_Hegde.jpg"],
  ["Heroine","Keerthy Suresh","https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Keerthy_Suresh_at_Bhola_Shankar_pre_release_event_%28cropped%29.jpg/330px-Keerthy_Suresh_at_Bhola_Shankar_pre_release_event_%28cropped%29.jpg","Verghese TK","CC BY-SA 4.0","Keerthy_Suresh_at_Bhola_Shankar_pre_release_event_(cropped).jpg"],
  ["Heroine","Sreeleela","https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Sreeleela_in_2026.png/330px-Sreeleela_in_2026.png","Bollywood Hungama","CC BY 3.0","Sreeleela_in_2026.png"],
  ["Heroine","Nithya Menen","https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Nithya_Menen_2023_Alt.jpg/330px-Nithya_Menen_2023_Alt.jpg","Mydreamsparrow","CC BY-SA 4.0","Nithya_Menen_2023_Alt.jpg"],
  ["Comedy","Brahmanandam","https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Brahmanandam_at_ANR_Awards.png/330px-Brahmanandam_at_ANR_Awards.png","Bollywood Hungama","CC BY 3.0","Brahmanandam_at_ANR_Awards.png"],
  ["Comedy","Ali","https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Ali_Telugu_actor.jpg/330px-Ali_Telugu_actor.jpg","ETV Telugu India","CC BY 3.0","Ali_Telugu_actor.jpg"],
  ["Comedy","Sunil","https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Sunil_Telugu_Film_Actor.jpg/330px-Sunil_Telugu_Film_Actor.jpg","Samratgi","CC BY-SA 3.0","Sunil_Telugu_Film_Actor.jpg"],
  ["Comedy","Vennela Kishore","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Vennela_Kishore.jpg/330px-Vennela_Kishore.jpg","Francesc Fort","CC BY-SA 3.0","Vennela_Kishore.jpg"],
  ["Comedy","M. S. Narayana"],
  ["Comedy","Venu Madhav"],
  ["Comedy","Dharmavarapu Subramanyam","https://upload.wikimedia.org/wikipedia/commons/0/0c/Dharmavarapu_Subramanyam.jpg","Durgapradeep","CC BY-SA 3.0","Dharmavarapu_Subramanyam.jpg"],
  ["Comedy","Kovai Sarala","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Kovai_Sarala.jpg/330px-Kovai_Sarala.jpg","Dream Merchants Ad Film Production House","CC BY 3.0","Kovai_Sarala.jpg"],
  ["Comedy","Priyadarshi","https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Priyadarshi.jpg/330px-Priyadarshi.jpg","Batthini Vinay Kumar Goud","CC BY-SA 4.0","Priyadarshi.jpg"],
  ["Comedy","Rahul Ramakrishna"],
  ["Comedy","Srinivasa Reddy"],
  ["Comedy","Rajendra Prasad","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Rajendra_Prasad.png/330px-Rajendra_Prasad.png","https://www.youtube.com/channel/UCnq8_H00sbQH6NoGJ-8ftJQ","CC BY 3.0","Rajendra_Prasad.png"],
  ["Comedy","Raghu Babu","https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Raghu_Babu.png/330px-Raghu_Babu.png","https://www.youtube.com/c/AmmaNews1","CC BY 3.0","Raghu_Babu.png"],
  ["Comedy","Satya"],
  ["Comedy","Saptagiri"],
  ["Comedy","Allari Naresh","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Allari_Naresh_at_Ugram_pressmeet.jpg/330px-Allari_Naresh_at_Ugram_pressmeet.jpg","SkyVideos Telugu","CC BY 3.0","Allari_Naresh_at_Ugram_pressmeet.jpg"],
  ["Comedy","Naveen Polishetty"],
  ["Comedy","Prudhvi Raj"],
  ["Character","Kota Srinivasa Rao","https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Kota_Srinivasa_Rao_2016.JPG/330px-Kota_Srinivasa_Rao_2016.JPG","Rishabh Tatiraju","CC BY-SA 4.0","Kota_Srinivasa_Rao_2016.JPG"],
  ["Character","Prakash Raj","https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Prakash_Raj_at_KLF_18_kozhikode_%28cropped%29.jpg/330px-Prakash_Raj_at_KLF_18_kozhikode_%28cropped%29.jpg","Sreejithkoiloth","CC BY-SA 4.0","Prakash_Raj_at_KLF_18_kozhikode_(cropped).jpg"],
  ["Character","Rao Ramesh","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Rao_Ramesh_at_Mukunda_success_meet.jpg/330px-Rao_Ramesh_at_Mukunda_success_meet.jpg","Telugu Full Screen","CC BY 3.0","Rao_Ramesh_at_Mukunda_success_meet.jpg"],
  ["Character","Jagapathi Babu","https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Jagapathi_Babu_at_62nd_Filmfare_awards_south.jpg/330px-Jagapathi_Babu_at_62nd_Filmfare_awards_south.jpg","Bollywood Hungama","CC BY 3.0","Jagapathi_Babu_at_62nd_Filmfare_awards_south.jpg"],
  ["Character","Tanikella Bharani","https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Tanikella_Bharani.jpg/330px-Tanikella_Bharani.jpg","Batthini Vinay Kumar Goud","CC BY-SA 4.0","Tanikella_Bharani.jpg"],
  ["Character","Murali Sharma","https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/MuraliSharma.jpg/330px-MuraliSharma.jpg","Bollywood Hungama","CC BY 3.0","MuraliSharma.jpg"],
  ["Character","Nassar","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Nassar_at_Oru_Kadhai_Sollattumaa_Audio_Launch_%28cropped%29.jpg/330px-Nassar_at_Oru_Kadhai_Sollattumaa_Audio_Launch_%28cropped%29.jpg","Sriram Narasimhan Silverscreen Media Inc. (https://silverscreen.in)","CC BY-SA 3.0","Nassar_at_Oru_Kadhai_Sollattumaa_Audio_Launch_(cropped).jpg"],
  ["Character","Srikanth","https://upload.wikimedia.org/wikipedia/commons/8/8b/Meka_Srikanth_CCL.jpg","Bollywood Hungama","CC BY 3.0","Meka_Srikanth_CCL.jpg"],
  ["Character","Naresh"],
  ["Character","Sonu Sood","https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Sonu_sood_colors_indian_telly_awards.jpg/330px-Sonu_sood_colors_indian_telly_awards.jpg","Bollywood Hungama","CC BY 3.0","Sonu_sood_colors_indian_telly_awards.jpg"],
  ["Character","Ajay","https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Ajay_Actor.jpg/330px-Ajay_Actor.jpg","Batthini Vinay Kumar Goud","CC BY-SA 4.0","Ajay_Actor.jpg"],
  ["Character","Posani Krishna Murali","https://upload.wikimedia.org/wikipedia/commons/d/dd/Posani_Krishna_Murali.jpg","Durgapradeep","CC BY-SA 3.0","Posani_Krishna_Murali.jpg"],
  ["Character","Mohan Babu","https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Mohan_Babu_Manchu.jpg/330px-Mohan_Babu_Manchu.jpg","Ravikrishnam","CC BY-SA 4.0","Mohan_Babu_Manchu.jpg"],
  ["Character","Sathyaraj","https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Sathiyaraj.JPG/330px-Sathiyaraj.JPG","Gavaskar.tk","CC BY-SA 4.0","Sathiyaraj.JPG"],
  ["Character","Fahadh Faasil","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Fahadh_Faasil_2019.jpg/330px-Fahadh_Faasil_2019.jpg","Asianet","CC BY 3.0","Fahadh_Faasil_2019.jpg"],
  ["Character","S. J. Suryah","https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/SJ_Surya_at_Iraivi_Press_Meet_%28cropped%29.jpg/330px-SJ_Surya_at_Iraivi_Press_Meet_%28cropped%29.jpg","Silverscreen Media Inc. (https://silverscreen.in)","CC BY-SA 3.0","SJ_Surya_at_Iraivi_Press_Meet_(cropped).jpg"],
  ["Character","Brahmaji","https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Brahmaji_Indian_actor.jpg/330px-Brahmaji_Indian_actor.jpg","Krishnam Bhaje","CC BY 4.0","Brahmaji_Indian_actor.jpg"],
  ["Character","Subbaraju","https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Subbarajuactor.jpg/330px-Subbarajuactor.jpg","Kaly5746","CC BY-SA 4.0","Subbarajuactor.jpg"],
  ["Music","S. P. Balu","https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/S._P._Balasubrahmanyam_at_the_%27Gurkha%27_Audio_Launch.jpg/330px-S._P._Balasubrahmanyam_at_the_%27Gurkha%27_Audio_Launch.jpg","Sriram Narasimhan Silverscreen Media Inc. (https://silverscreen.in)","CC BY-SA 3.0","S._P._Balasubrahmanyam_at_the_'Gurkha'_Audio_Launch.jpg"],
  ["Music","K. S. Chithra","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Melody_Queen_of_Indian_Cinema_Dr._K_S_Chithra_%28cropped%29.jpg/330px-Melody_Queen_of_Indian_Cinema_Dr._K_S_Chithra_%28cropped%29.jpg","VARDHANSIMHA","CC0","Melody_Queen_of_Indian_Cinema_Dr._K_S_Chithra_(cropped).jpg"],
  ["Music","M. M. Keeravani","https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/M._M._Keeravani_at_Inji_Iduppazhagi_Audio_Launch_%28cropped%29.jpg/330px-M._M._Keeravani_at_Inji_Iduppazhagi_Audio_Launch_%28cropped%29.jpg","Silverscreen Media Inc. (https://silverscreen.in)","CC BY-SA 3.0","M._M._Keeravani_at_Inji_Iduppazhagi_Audio_Launch_(cropped).jpg"],
  ["Music","Mani Sharma","https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Manisharma.jpg/330px-Manisharma.jpg","Malliklal","CC BY-SA 4.0","Manisharma.jpg"],
  ["Music","Devi Sri Prasad","https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Devi_sri_prasad.jpg/330px-Devi_sri_prasad.jpg","Wurlover","CC BY-SA 3.0","Devi_sri_prasad.jpg"],
  ["Music","Thaman S","https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/S._Thaman_at_Damaal_Dumeel_Audio_Launch.jpg/330px-S._Thaman_at_Damaal_Dumeel_Audio_Launch.jpg","Gowrishanker Siva, Silverscreen Media Inc. (https://silverscreen.in)","CC BY-SA 3.0","S._Thaman_at_Damaal_Dumeel_Audio_Launch.jpg"],
  ["Music","Mickey J. Meyer","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Mickeyjmeyer.jpg/330px-Mickeyjmeyer.jpg","Quietbirdentertainments","CC BY-SA 4.0","Mickeyjmeyer.jpg"],
  ["Music","Chakri","https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Chakri_%28music_director%29.jpg/330px-Chakri_%28music_director%29.jpg","Pranayraj1985","CC BY-SA 4.0","Chakri_(music_director).jpg"],
  ["Music","Anirudh Ravichander","https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Anirudh_Ravichander_at_Audi_Ritz_Style_Awards_2017_%28cropped%29.jpg/330px-Anirudh_Ravichander_at_Audi_Ritz_Style_Awards_2017_%28cropped%29.jpg","https://silverscreen.in","CC BY-SA 3.0","Anirudh_Ravichander_at_Audi_Ritz_Style_Awards_2017_(cropped).jpg"],
  ["Music","R. P. Patnaik","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/R._P._Patnaik.jpg/330px-R._P._Patnaik.jpg","Msnlalithprem","CC0","R._P._Patnaik.jpg"],
  ["Music","Sirivennela Seetharama Sastry","https://upload.wikimedia.org/wikipedia/commons/2/2e/Sirivennela_Sitaramasastri.jpg","Aniventure","CC BY-SA 3.0","Sirivennela_Sitaramasastri.jpg"],
  ["Music","Chandrabose","https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Chandrabose_with_Academy_Award_2023.jpg/330px-Chandrabose_with_Academy_Award_2023.jpg","Kishorekasturi","CC BY-SA 4.0","Chandrabose_with_Academy_Award_2023.jpg"],
  ["Music","Sid Sriram","https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Sid_Sriram.jpg/330px-Sid_Sriram.jpg","Dharshgopal","CC BY-SA 4.0","Sid_Sriram.jpg"],
  ["Music","Anup Rubens","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Anup_Rubens.jpg/330px-Anup_Rubens.jpg","Telugu Mirchi","CC BY 3.0","Anup_Rubens.jpg"],
  ["Music","Shreya Ghoshal","https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Shreya_Ghoshal_Behindwoods_Gold_Icons_Awards_2023_%28cropped%29.jpg/330px-Shreya_Ghoshal_Behindwoods_Gold_Icons_Awards_2023_%28cropped%29.jpg","Behindwoods","CC BY-SA 3.0","Shreya_Ghoshal_Behindwoods_Gold_Icons_Awards_2023_(cropped).jpg"],
  ["Music","Sunitha","https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Sunitha.jpg/330px-Sunitha.jpg","Danielchaitanya","CC BY-SA 3.0","Sunitha.jpg"],
  ["Music","Geetha Madhuri"],
  ["Music","A. R. Rahman","https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/AR_Rahman_at_Premier_Futsal_Press_Meet_%28cropped%29.jpg/330px-AR_Rahman_at_Premier_Futsal_Press_Meet_%28cropped%29.jpg","Sriram Narasimhan","CC BY-SA 4.0","AR_Rahman_at_Premier_Futsal_Press_Meet_(cropped).jpg"],
  ["Director","S. S. Rajamouli","https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/SS_Rajamouli%2C_2021.jpg/330px-SS_Rajamouli%2C_2021.jpg","Dani Charles Silverscreen Media Inc. (https://silverscreen.in)","CC BY-SA 3.0","SS_Rajamouli,_2021.jpg"],
  ["Director","Puri Jagannadh","https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Puri_Jagannadh_at_Ek_Niranjan_audio_release_event_%28cropped%29.jpg/330px-Puri_Jagannadh_at_Ek_Niranjan_audio_release_event_%28cropped%29.jpg","Dammiadejonwo","Public domain","Puri_Jagannadh_at_Ek_Niranjan_audio_release_event_(cropped).jpg"],
  ["Director","Trivikram Srinivas","https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Trivikram-srinivas-director.jpg/330px-Trivikram-srinivas-director.jpg","Dhanunjaya Naidu","CC BY-SA 4.0","Trivikram-srinivas-director.jpg"],
  ["Director","Sukumar","https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Sukku-one.jpg/330px-Sukku-one.jpg","Mkt1988","CC BY-SA 3.0","Sukku-one.jpg"],
  ["Director","Sekhar Kammula","https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Shekhar_Kammula.jpg/330px-Shekhar_Kammula.jpg","Batthini Vinay Kumar Goud","CC BY-SA 4.0","Shekhar_Kammula.jpg"],
  ["Director","Koratala Siva","https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Koratala_Siva_%28cropped%29.jpg/330px-Koratala_Siva_%28cropped%29.jpg","Film Companion South","CC BY 3.0","Koratala_Siva_(cropped).jpg"],
  ["Director","V. V. Vinayak","https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/V._V._Vinayak.jpg/330px-V._V._Vinayak.jpg","Desiplaza TV USA","CC BY 3.0","V._V._Vinayak.jpg"],
  ["Director","Srinu Vaitla"],
  ["Director","Krishna Vamsi"],
  ["Director","Ram Gopal Varma","https://upload.wikimedia.org/wikipedia/commons/c/cd/RamGopalVarma.jpg","Bollywood Hungama","CC BY 3.0","RamGopalVarma.jpg"],
  ["Director","Boyapati Srinu","https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Boyapati_Srinu.jpg/330px-Boyapati_Srinu.jpg","Batthini Vinay Kumar Goud","CC BY-SA 4.0","Boyapati_Srinu.jpg"],
  ["Director","Anil Ravipudi","https://upload.wikimedia.org/wikipedia/commons/5/56/Anil_Ravipudi_at_71st_National_Film_Awards_%28cropped%29_%28cropped%29.jpg","President's Secretariat","GODL-India","Anil_Ravipudi_at_71st_National_Film_Awards_(cropped)_(cropped).jpg"],
  ["Director","Sandeep Reddy Vanga","https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Sandeep_Reddy_Vanga_At_Amb_Cinemas_%28cropped%29.jpg/330px-Sandeep_Reddy_Vanga_At_Amb_Cinemas_%28cropped%29.jpg","RaoSugoi","CC0","Sandeep_Reddy_Vanga_At_Amb_Cinemas_(cropped).jpg"],
  ["Director","Vamshi Paidipally","https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Vamsi_Paidipally.jpg/330px-Vamsi_Paidipally.jpg","Desiplaza TV USA","CC BY 3.0","Vamsi_Paidipally.jpg"],
  ["Director","Surender Reddy"],
  ["Director","Harish Shankar","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Harish_Shankar.jpg/330px-Harish_Shankar.jpg","Desiplaza TV USA","CC BY 3.0","Harish_Shankar.jpg"],
  ["Director","Prashanth Neel","https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Prashanth_Neel_in_2022.jpg/330px-Prashanth_Neel_in_2022.jpg","Sriram Narasimhan","CC BY-SA 3.0","Prashanth_Neel_in_2022.jpg"],
  ["Director","Nag Ashwin","https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Nag_Ashwin_by_Gage_Skidmore.jpg/330px-Nag_Ashwin_by_Gage_Skidmore.jpg","Gage Skidmore","CC BY-SA 3.0","Nag_Ashwin_by_Gage_Skidmore.jpg"],
];

// Easy has only heroes and heroines. Medium adds directors and a few music directors. Both are built from famous, mostly recent films.
// People who aren't in the Advanced list above:
const MT_EASY_MORE = [
  ["Hero","Varun Tej","https://upload.wikimedia.org/wikipedia/commons/e/e0/Varun_Tej_snapped_promoting_Operation-Valentine.jpg","Bollywood Hungama","CC BY 3.0","Varun_Tej_snapped_promoting_Operation-Valentine.jpg"],
  ["Hero","Dulquer Salmaan","https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Dulquer_promoting_Zoya_Factor_cropped.jpg/330px-Dulquer_promoting_Zoya_Factor_cropped.jpg","Bollywood Hungama","CC BY 3.0","Dulquer_promoting_Zoya_Factor_cropped.jpg"],
  ["Heroine","Mrunal Thakur","https://upload.wikimedia.org/wikipedia/commons/d/d1/Mrunal_Thakur_snapped_at_the_grand_celebration_of_Maddock_Films%E2%80%99_remarkable_journey_in_cinema_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Mrunal_Thakur_snapped_at_the_grand_celebration_of_Maddock_Films’_remarkable_journey_in_cinema_(cropped).jpg"],
  ["Heroine","Krithi Shetty","https://upload.wikimedia.org/wikipedia/commons/f/fa/Krithi_Shetty_in_2024_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Krithi_Shetty_in_2024_(cropped).jpg"],
  ["Heroine","Kiara Advani","https://upload.wikimedia.org/wikipedia/commons/8/82/Kiara_Advani_snapped_at_Parachute_launch_event_%285%29_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Kiara_Advani_snapped_at_Parachute_launch_event_(5)_(cropped).jpg"],
  ["Heroine","Meenakshi Chaudhary","https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Meenakshi_in_an_interview.png/330px-Meenakshi_in_an_interview.png","https://www.youtube.com/@CineHome","CC BY 3.0","Meenakshi_in_an_interview.png"],
  ["Director","Parasuram"],
  ["Director","Gowtam Tinnanuri"],
  ["Director","Gopichand Malineni"],
  ["Director","Bobby Kolli","https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Kolli_Bobby.jpg/330px-Kolli_Bobby.jpg","BubbleWombleBee12","CC BY-SA 4.0","Kolli_Bobby.jpg"],
  ["Music","Gopi Sundar"],
  ["Hero","Sharwanand","https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Sharwanand_Myneni.jpg/330px-Sharwanand_Myneni.jpg","Saibaba2012","CC BY-SA 3.0","Sharwanand_Myneni.jpg"],
  ["Hero","Nikhil"],
  ["Hero","Sai Dharam Tej","https://upload.wikimedia.org/wikipedia/commons/4/4c/Sai_6.jpg","Eelelectric25","CC BY-SA 4.0","Sai_6.jpg"],
  ["Hero","Akhil Akkineni","https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Akkineni_Akhil.jpg/330px-Akkineni_Akhil.jpg","Telugu Mirchi","CC BY 3.0","Akkineni_Akhil.jpg"],
  ["Hero","Siddhu Jonnalagadda","https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Siddhu_Jonnalagadda_in_2022.jpg/330px-Siddhu_Jonnalagadda_in_2022.jpg","Super Macha","CC BY 3.0","Siddhu_Jonnalagadda_in_2022.jpg"],
  ["Hero","Adivi Sesh","https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Adivi_Sesh.png/330px-Adivi_Sesh.png","Sreeni Media","CC BY 3.0","Adivi_Sesh.png"],
  ["Heroine","Raashii Khanna","https://upload.wikimedia.org/wikipedia/commons/4/4c/Raashi_Khanna_at_the_premiere_of_film_12th_Fail_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Raashi_Khanna_at_the_premiere_of_film_12th_Fail_(cropped).jpg"],
  ["Heroine","Anupama","https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/AnupamaParameswaran_%28cropped%29.jpg/330px-AnupamaParameswaran_%28cropped%29.jpg","Avinashrint2","CC BY-SA 4.0","AnupamaParameswaran_(cropped).jpg"],
  ["Heroine","Nivetha Thomas","https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Nivetha_Thomas.png/330px-Nivetha_Thomas.png","https://www.youtube.com/channel/UCnq8_H00sbQH6NoGJ-8ftJQ","CC BY 3.0","Nivetha_Thomas.png"],
  ["Heroine","Lavanya Tripathi","https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Lavanya_tripati_from_the_sets_of_mister.png/330px-Lavanya_tripati_from_the_sets_of_mister.png","madhuram videos","CC BY 3.0","Lavanya_tripati_from_the_sets_of_mister.png"],
  ["Heroine","Mehreen","https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Mehreen_Pirzada_grace_the_media_meet_of_Phillauri.jpg/330px-Mehreen_Pirzada_grace_the_media_meet_of_Phillauri.jpg","Bollywood Hungama","CC BY 3.0","Mehreen_Pirzada_grace_the_media_meet_of_Phillauri.jpg"],
  ["Heroine","Nidhhi Agerwal","https://upload.wikimedia.org/wikipedia/commons/7/79/Nidhhi_Agerwal_grace_the_GQ_Best_Dressed_Awards_2018_%2810%29_%28cropped%29.jpg","Bollywood Hungama","CC BY 3.0","Nidhhi_Agerwal_grace_the_GQ_Best_Dressed_Awards_2018_(10)_(cropped).jpg"],
  ["Heroine","Deepika Padukone","https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Deepika_Padukone_2025_%281%29.png/330px-Deepika_Padukone_2025_%281%29.png","Narendra Modi","CC BY 3.0","Deepika_Padukone_2025_(1).png"],
];
// "Film = people on Medium cards who worked on it". Everyone named here is in Medium, and the heroes and heroines are in Easy too, so adding a film (or a person) is one line.
// The table can still name any film; this only picks the deck and gives the first player a card that matches.
const MT_FILMS = `
RRR = Ram Charan, Jr NTR, S. S. Rajamouli, M. M. Keeravani
Baahubali: The Beginning = Prabhas, Rana Daggubati, Anushka Shetty, Tamannaah, S. S. Rajamouli, M. M. Keeravani
Pushpa: The Rise = Allu Arjun, Rashmika Mandanna, Samantha, Sukumar, Devi Sri Prasad
Pushpa 2: The Rule = Allu Arjun, Rashmika Mandanna, Sreeleela, Sukumar, Devi Sri Prasad
Ala Vaikunthapurramuloo = Allu Arjun, Pooja Hegde, Trivikram Srinivas, Thaman S
Guntur Kaaram = Mahesh Babu, Sreeleela, Meenakshi Chaudhary, Trivikram Srinivas, Thaman S
Sarkaru Vaari Paata = Mahesh Babu, Keerthy Suresh, Parasuram, Thaman S
Sarileru Neekevvaru = Mahesh Babu, Rashmika Mandanna, Anil Ravipudi, Devi Sri Prasad
Maharshi = Mahesh Babu, Pooja Hegde, Vamshi Paidipally, Devi Sri Prasad
Bharat Ane Nenu = Mahesh Babu, Kiara Advani, Koratala Siva, Devi Sri Prasad
Srimanthudu = Mahesh Babu, Shruti Haasan, Koratala Siva, Devi Sri Prasad
Rangasthalam = Ram Charan, Samantha, Sukumar, Devi Sri Prasad
Game Changer = Ram Charan, Kiara Advani, Thaman S
Dhruva = Ram Charan, Rakul Preet Singh, Surender Reddy
Devara: Part 1 = Jr NTR, Koratala Siva, Anirudh Ravichander
Aravinda Sametha Veera Raghava = Jr NTR, Pooja Hegde, Trivikram Srinivas, Thaman S
Janatha Garage = Jr NTR, Samantha, Nithya Menen, Koratala Siva, Devi Sri Prasad
Temper = Jr NTR, Kajal Aggarwal, Puri Jagannadh
Nannaku Prematho = Jr NTR, Rakul Preet Singh, Sukumar, Devi Sri Prasad
Salaar: Part 1 – Ceasefire = Prabhas, Shruti Haasan
Kalki 2898 AD = Prabhas, Nag Ashwin
Radhe Shyam = Prabhas, Pooja Hegde
Geetha Govindam = Vijay Deverakonda, Rashmika Mandanna, Parasuram, Gopi Sundar
Dear Comrade = Vijay Deverakonda, Rashmika Mandanna
Kushi = Vijay Deverakonda, Samantha
Liger = Vijay Deverakonda, Puri Jagannadh
Kingdom = Vijay Deverakonda, Gowtam Tinnanuri, Anirudh Ravichander
Mahanati = Keerthy Suresh, Samantha, Dulquer Salmaan, Vijay Deverakonda, Nag Ashwin, Mickey J. Meyer
Sita Ramam = Dulquer Salmaan, Mrunal Thakur, Rashmika Mandanna
Lucky Baskhar = Dulquer Salmaan, Meenakshi Chaudhary
Jersey = Nani, Gowtam Tinnanuri, Anirudh Ravichander
Shyam Singha Roy = Nani, Sai Pallavi, Krithi Shetty, Mickey J. Meyer
Middle Class Abbayi = Nani, Sai Pallavi, Devi Sri Prasad
Dasara = Nani, Keerthy Suresh
Hi Nanna = Nani, Mrunal Thakur
Nenu Local = Nani, Keerthy Suresh, Devi Sri Prasad
Eega = Nani, Samantha, S. S. Rajamouli, M. M. Keeravani
Fidaa = Varun Tej, Sai Pallavi, Sekhar Kammula
Love Story = Naga Chaitanya, Sai Pallavi, Sekhar Kammula
Thandel = Naga Chaitanya, Sai Pallavi, Devi Sri Prasad
Majili = Naga Chaitanya, Samantha, Gopi Sundar
Manam = Nagarjuna, Naga Chaitanya, Samantha
Kuberaa = Nagarjuna, Rashmika Mandanna, Sekhar Kammula, Devi Sri Prasad
Bangarraju = Nagarjuna, Naga Chaitanya, Krithi Shetty
Oopiri = Nagarjuna, Tamannaah, Vamshi Paidipally, Gopi Sundar
Akhanda = Balakrishna, Boyapati Srinu, Thaman S
Bhagavanth Kesari = Balakrishna, Kajal Aggarwal, Sreeleela, Anil Ravipudi, Thaman S
Veera Simha Reddy = Balakrishna, Shruti Haasan, Gopichand Malineni, Thaman S
Daaku Maharaaj = Balakrishna, Bobby Kolli, Thaman S
Waltair Veerayya = Chiranjeevi, Ravi Teja, Shruti Haasan, Bobby Kolli, Devi Sri Prasad
Krack = Ravi Teja, Shruti Haasan, Gopichand Malineni, Thaman S
Dhamaka = Ravi Teja, Sreeleela
Khaidi No. 150 = Chiranjeevi, Kajal Aggarwal, Devi Sri Prasad
Sye Raa Narasimha Reddy = Chiranjeevi, Nayanthara, Tamannaah, Anushka Shetty, Surender Reddy
Godfather = Chiranjeevi, Nayanthara, Puri Jagannadh, Thaman S
F2: Fun and Frustration = Venkatesh, Varun Tej, Tamannaah, Anil Ravipudi, Devi Sri Prasad
Sankranthiki Vasthunam = Venkatesh, Meenakshi Chaudhary, Anil Ravipudi
Vakeel Saab = Pawan Kalyan, Shruti Haasan, Thaman S
Bheemla Nayak = Pawan Kalyan, Rana Daggubati, Nithya Menen, Thaman S
Attarintiki Daredi = Pawan Kalyan, Samantha, Trivikram Srinivas, Devi Sri Prasad
Gabbar Singh = Pawan Kalyan, Shruti Haasan, Harish Shankar, Devi Sri Prasad
A Aa = Nithiin, Samantha, Trivikram Srinivas, Mickey J. Meyer
Bheeshma = Nithiin, Rashmika Mandanna
ISmart Shankar = Ram Pothineni, Puri Jagannadh
Skanda = Ram Pothineni, Sreeleela, Boyapati Srinu, Thaman S
The Warriorr = Ram Pothineni, Krithi Shetty, Devi Sri Prasad
Race Gurram = Allu Arjun, Shruti Haasan, Surender Reddy, Thaman S
S/O Satyamurthy = Allu Arjun, Samantha, Nithya Menen, Trivikram Srinivas, Devi Sri Prasad
Sarrainodu = Allu Arjun, Rakul Preet Singh, Boyapati Srinu, Thaman S
Duvvada Jagannadham = Allu Arjun, Pooja Hegde, Harish Shankar, Devi Sri Prasad
Gaddalakonda Ganesh = Varun Tej, Pooja Hegde, Harish Shankar, Mickey J. Meyer
`.trim().split('\n').map(l => l.split(' = ')[1].split(', '));
// More films for Easy: heroes and heroines only. Anyone named here is in Easy.
const MT_EASY_FILMS = `
Kalki 2898 AD = Prabhas, Deepika Padukone, Vijay Deverakonda, Dulquer Salmaan, Mrunal Thakur
Baahubali: The Beginning = Prabhas, Rana Daggubati, Anushka Shetty, Tamannaah, Ramya Krishnan, Adivi Sesh
HIT: The Second Case = Adivi Sesh, Meenakshi Chaudhary, Nani
Family Star = Vijay Deverakonda, Mrunal Thakur
World Famous Lover = Vijay Deverakonda, Raashii Khanna
Tillu Square = Siddhu Jonnalagadda, Anupama
Telusu Kada = Siddhu Jonnalagadda, Raashii Khanna
Krishna and His Leela = Siddhu Jonnalagadda, Rana Daggubati
Karthikeya 2 = Nikhil, Anupama
18 Pages = Nikhil, Anupama
Arjun Suravaram = Nikhil, Lavanya Tripathi
Spy = Nikhil, Rana Daggubati
Shatamanam Bhavati = Sharwanand, Anupama
Mahanubhavudu = Sharwanand, Mehreen
Padi Padi Leche Manasu = Sharwanand, Sai Pallavi
Aadavallu Meeku Johaarlu = Sharwanand, Rashmika Mandanna
Manamey = Sharwanand, Krithi Shetty
Supreme = Sai Dharam Tej, Raashii Khanna
Prati Roju Pandage = Sai Dharam Tej, Raashii Khanna
Winner = Sai Dharam Tej, Rakul Preet Singh
Tej I Love You = Sai Dharam Tej, Anupama
Bro = Pawan Kalyan, Sai Dharam Tej
Most Eligible Bachelor = Akhil Akkineni, Pooja Hegde
Mr. Majnu = Akhil Akkineni, Nidhhi Agerwal
Manam = Nagarjuna, Naga Chaitanya, Samantha, Shriya Saran, Akhil Akkineni
Tholi Prema = Varun Tej, Raashii Khanna
Venky Mama = Venkatesh, Naga Chaitanya, Raashii Khanna
Jai Lava Kusa = Jr NTR, Raashii Khanna, Nivetha Thomas
Bengal Tiger = Ravi Teja, Tamannaah, Raashii Khanna
Srinivasa Kalyanam = Nithiin, Raashii Khanna
Jil = Gopichand, Raashii Khanna
Pakka Commercial = Gopichand, Raashii Khanna
Loukyam = Gopichand, Rakul Preet Singh
Seetimaarr = Gopichand, Tamannaah
Hello Guru Prema Kosame = Ram Pothineni, Anupama
Nenu Sailaja = Ram Pothineni, Keerthy Suresh
Pandaga Chesko = Ram Pothineni, Rakul Preet Singh
ISmart Shankar = Ram Pothineni, Nidhhi Agerwal
Rang De = Nithiin, Keerthy Suresh
Extra Ordinary Man = Nithiin, Sreeleela
Ninnu Kori = Nani, Nivetha Thomas
Gentleman = Nani, Nivetha Thomas
Vakeel Saab = Pawan Kalyan, Nivetha Thomas, Shruti Haasan
Krishna Gaadi Veera Prema Gaadha = Nani, Mehreen
Bhale Bhale Magadivoy = Nani, Lavanya Tripathi
Soggade Chinni Nayana = Nagarjuna, Ramya Krishnan, Lavanya Tripathi
Antariksham 9000 KMPH = Varun Tej, Lavanya Tripathi
F3: Fun and Frustration = Venkatesh, Varun Tej, Tamannaah, Mehreen
Raja the Great = Ravi Teja, Mehreen
Khiladi = Ravi Teja, Meenakshi Chaudhary
Hari Hara Veera Mallu = Pawan Kalyan, Nidhhi Agerwal
The RajaSaab = Prabhas, Nidhhi Agerwal
Savyasachi = Naga Chaitanya, Nidhhi Agerwal
Rarandoi Veduka Chudham = Naga Chaitanya, Rakul Preet Singh
Spyder = Mahesh Babu, Rakul Preet Singh
Vinaya Vidheya Rama = Ram Charan, Kiara Advani
Simha = Balakrishna, Nayanthara
Jai Simha = Balakrishna, Nayanthara
Babu Bangaram = Venkatesh, Nayanthara
Seethamma Vakitlo Sirimalle Chettu = Mahesh Babu, Venkatesh, Samantha
Gopala Gopala = Venkatesh, Pawan Kalyan, Shriya Saran
Mirchi = Prabhas, Anushka Shetty
Magadheera = Ram Charan, Kajal Aggarwal, Chiranjeevi
Businessman = Mahesh Babu, Kajal Aggarwal
Dookudu = Mahesh Babu, Samantha
Pokiri = Mahesh Babu, Ileana D'Cruz
Jalsa = Pawan Kalyan, Ileana D'Cruz
Kick = Ravi Teja, Ileana D'Cruz
Julayi = Allu Arjun, Ileana D'Cruz
Athadu = Mahesh Babu, Trisha
Varsham = Prabhas, Trisha, Gopichand
Dammu = Jr NTR, Trisha
Chatrapathi = Prabhas, Shriya Saran
Orange = Ram Charan, Genelia
Ready = Ram Pothineni, Genelia
Happy = Allu Arjun, Genelia
`.trim().split('\n').map(l => l.split(' = ')[1].split(', '));
