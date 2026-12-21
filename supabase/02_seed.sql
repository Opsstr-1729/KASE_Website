-- KASE website – starting content (generated from seed-data.json).

-- Run ONCE after 01_schema.sql. Re-running REPLACES all website content (enquiries are kept).

begin;

truncate public.settings, public.pages, public.ticker_items, public.leaders, public.highlights, public.login_links, public.board_members, public.team_groups, public.team_members, public.activities, public.centres, public.partners, public.providers, public.notifications, public.publications, public.content_blocks, public.stat_items, public.sector_stats, public.rti_officers, public.social_links, public.gallery_items, public.blog_posts restart identity cascade;

insert into public.settings (key, value) values ('home_about', '["With the objective of skilling the young workforce of Keralam and elevating their skills to global standards for employment in India and abroad, the Government of Keralam has set up Kerala Academy for Skills Excellence (KASE), a non-profit company, as the nodal agency for facilitating and coordinating the various skill development initiatives of the state.", "KASE is designated as the State Skill Development Mission as per G.O.(Rt) No.1501/16/LBR dated 02.12.2016, to function as the nodal body for the convergence of all skill initiatives of the state, under the Department of Labour and Skills.", "KASE promotes, establishes, monitors, governs and regulates institutions and academies for skills excellence, and accredits courses run by skill training institutions through a high-level committee of experts.", "Considering Keralam’s distinct demographic profile, KASE has adopted unique skilling models with industry tie-ups and placement linkages – including Centres of Excellence, Kaushal Kendras, Employability Centres, Career Development Centres and the Pradhan Mantri Kaushal Vikas Yojana."]'::jsonb);

insert into public.settings (key, value) values ('vmg', '{"Vision": "Skilling the young workforce of Keralam and elevating their skills to global standards in order to make them employable and to provide a market-relevant skilled workforce.", "Mission": "To promote, establish, set up, monitor, govern and regulate institutions and academies for skill excellence through the effective utilisation of resources in the skilling ecosystem, thereby ensuring skill convergence in the state.", "Goal": "Effective utilisation of resources in the skilling ecosystem, thereby ensuring convergence of all skill training activities in the state."}'::jsonb);

insert into public.settings (key, value) values ('home_section_ledes', '{"board": "KASE is governed by a ten-member Board chaired by the Secretary (Skill Development).", "activities": "KASE coordinates and delivers skill development across Keralam as the State Skill Development Mission.", "centres": "KASE builds the infrastructure; industry partners deliver training, certification and placement to KASE’s standards."}'::jsonb);

insert into public.settings (key, value) values ('contact', '{"org": "Kerala Academy for Skills Excellence", "address": ["3rd Floor, Carmel Tower, Vazhuthacaud", "Thiruvananthapuram, Keralam 695014"], "phone": "+91 471 2735949", "email": "kase.kerala@gmail.com", "map_url": "https://www.google.com/maps/search/?api=1&query=Carmel+Tower+Vazhuthacaud+Thiruvananthapuram"}'::jsonb);

insert into public.settings (key, value) values ('form_options', '{"user_types": ["Industry / Employer", "Academic institution", "Training provider", "NGO / Civil society organisation", "Government department / agency", "International organisation / Foreign partner", "Student / Job seeker", "Trainer / Assessor", "Other"], "requirements": ["Partnership / MoU with KASE", "Accreditation of training courses", "Setting up a Centre of Excellence", "Recruitment / Hiring of trained candidates", "Internship / On-the-Job Training placement", "PMKVY – Training Centre / implementation partnership", "CSR / Funding support", "International skilling / Overseas placement", "Course or training enquiry (candidate)", "Other"], "districts": ["Thiruvananthapuram", "Kollam", "Pathanamthitta", "Alappuzha", "Kottayam", "Idukki", "Ernakulam", "Thrissur", "Palakkad", "Malappuram", "Kozhikode", "Wayanad", "Kannur", "Kasaragod"]}'::jsonb);

insert into public.settings (key, value) values ('notification_categories', '["Tenders", "Circulars", "Careers", "Announcements"]'::jsonb);

insert into public.settings (key, value) values ('board_groups', '{"lead": "Chairman & KASE management", "member": "Members", "office": "Members by designation"}'::jsonb);

insert into public.settings (key, value) values ('rti_link', '""'::jsonb);

insert into public.settings (key, value) values ('pmkvy_sector_list', '["Agriculture", "Banking, Financial Services and Insurance (BFSI)", "Beauty and Wellness", "Capital Goods", "Construction", "Electronics and Hardware", "Food Processing", "Green Jobs and Renewable Energy", "Healthcare", "Logistics", "IT-ITeS", "Retail", "Tourism and Hospitality", "Telecommunications", "Domestic and Personal Services"]'::jsonb);

insert into public.settings (key, value) values ('newsletter_drive_folder', '"https://drive.google.com/drive/folders/1gD4_lBK0d0b3xxRZZ5HcZjvUaAILLJ2d"'::jsonb);

insert into public.settings (key, value) values ('reports_drive_folder', '"https://drive.google.com/drive/folders/186MF1fflMhYjEKhFEl7uQp6HepJzLFJV"'::jsonb);

insert into public.pages (slug, title, parent, intro, coming_soon, soon_text, sort) values
  ('about', 'About KASE', 'KASE', 'Kerala Academy for Skills Excellence – the State Skill Development Mission of the Government of Keralam, under the Department of Labour and Skills.', false, '', 1),
  ('board', 'Our Board of Directors', 'KASE', 'KASE is governed by a ten-member Board of Directors chaired by the Secretary (Skill Development), Government of Keralam.', false, '', 2),
  ('team', 'Our Team', 'KASE', 'With its dynamic team, comprising young as well as highly experienced professionals from both the private sector and government organisations, KASE is fully equipped to bridge the skill gap in the state and realise the dream of a ‘Skilled Keralam’.', false, '', 3),
  ('centres-of-excellence', 'Our Centres of Excellence', '', 'KASE provides the basic shell infrastructure; training, certification and placement – including overseas placement – are delivered by the industrial partner to KASE’s standards, with curriculum and certification supervised by an independent academic council.', false, '', 4),
  ('pmkvy', 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY)', '', 'PMKVY is the flagship skill development scheme of the Ministry of Skill Development and Entrepreneurship, Government of India. In Keralam, KASE facilitates implementation through a network of eligible training institutions, with a focus on quality training, emerging skill requirements, industry engagement and digital monitoring.', false, '', 5),
  ('notifications', 'Notifications', '', 'Tenders, circulars, recruitment and other announcements from KASE.', false, '', 6),
  ('newsletter', 'Newsletter', 'Publications', '', false, '', 7),
  ('reports', 'Reports', 'Publications', 'Annual reports and other publications of KASE.', false, '', 8),
  ('partner', 'Partner with KASE', '', 'Industry, academic institutions, training providers, NGOs, government bodies and candidates can associate with KASE. Tell us about yourself and what you are looking for, and our team will get in touch.', false, '', 9),
  ('accredited-providers', 'Accredited Training Providers', 'Training Providers & Affiliated Courses', '', true, 'The list of KASE-accredited training providers will be published here.', 10),
  ('affiliated-courses', 'Affiliated Courses', 'Training Providers & Affiliated Courses', '', true, 'Details of courses affiliated with KASE will be published here.', 11),
  ('skill-india-international-centre', 'Skill India International Centre (SIIC), Keralam', '', 'A proposed international skilling hub at Inkel Towers, Angamaly, set up by KASE with the Ministry of Skill Development and Entrepreneurship, Government of India, to prepare Keralam’s youth for safe, ethical overseas employment.', false, '', 12),
  ('assessment-portal', 'Assessment Portal', '', '', true, 'The KASE Assessment Portal will be linked here.', 13),
  ('blog', 'Our Blog', '', 'Selected articles from KASE Chronicle, the newsletter of the State Skill Development Mission.', false, '', 14),
  ('gallery', 'Gallery', '', 'Photos and videos from KASE events and programmes, most recent first.', false, '', 15),
  ('pmis', 'Prime Minister Internship Scheme (PMIS)', '', 'Paid, real-world internships at top Indian companies for youth aged 18 to 25 – a Government of India scheme coordinated in Keralam by KASE.', false, '', 16),
  ('ksid', 'Kerala State Institute of Design (KSID)', '', 'A design education, research and innovation institution in Kollam – a unit of KASE under the Department of Labour and Skills, Government of Keralam.', false, '', 17),
  ('indiaskills', 'IndiaSkills Kerala', '', 'India''s premier skill competition and the pathway to WorldSkills – led in Keralam by KASE as the State Skill Development Mission and State Skill Secretariat.', false, '', 18),
  ('dsdc', 'District Skill Development Centres (DSDCs)', '', 'District-level hubs of KASE that connect students, job seekers, training institutions, Government departments and industries.', false, '', 19),
  ('jobs', 'Jobs & vacancies', '', 'Official portals for jobs, apprenticeships and overseas employment.', false, '', 20),
  ('e-learning', 'E-Learning', '', 'Free and open online learning through KASE''s partner portals.', false, '', 21),
  ('rti', 'RTI & statutory disclosures', '', 'Right to Information Act, 2005 – officers, disclosures and statutory documents of KASE.', false, '', 22);

insert into public.ticker_items (text, url, sort) values
  ('Admissions open for PMKVY 4.0 batches at IIIC, ESPOiR and in the caregiving sector.', '/pmkvy', 1),
  ('KASE invites sealed tenders for hiring of A/C cars.', '/notifications', 2);

insert into public.leaders (name, role, photo_url, message, url, sort) values
  ('Shri. V. D. Satheesan', 'Hon’ble Chief Minister of Keralam', '/assets/leaders/v-d-satheesan.jpg', '', '', 1),
  ('Shri. Shibu Baby John', 'Hon’ble Minister for Skill Development', '/assets/leaders/shibu-baby-john.jpg', '', '', 2),
  ('Shri. K. Biju IAS', 'Secretary (Skill Development) · Chairman, KASE', '/assets/leaders/k-biju-ias.jpg', '', '', 3),
  ('Dr. Sriram Venkitaraman IAS', 'Managing Director, KASE', '/assets/leaders/dr-sriram-venkitaraman-ias.jpg', '', '', 4);

insert into public.highlights (image_url, alt, caption, description, url, sort) values
  ('/assets/highlights/kase-deutsche-bahn-loi-signing.jpg', 'KASE and Deutsche Bahn AG representatives exchanging the signed Letter of Intent, with delegates from both sides', 'Letter of Intent (LoI) Exchanged Between KASE and Deutsche Bahn AG', 'KASE and Deutsche Bahn AG formalized their collaboration through the exchange of a Letter of Intent (LoI) to strengthen international skill development initiatives.', '', 1);

insert into public.login_links (icon, title, note, url, sort) values
  ('house', 'Industry / Academia / NGO Connect', 'Industry partners, academic institutions and NGOs', '', 1),
  ('person', 'KASE Employees', 'Staff login', '', 2),
  ('shield', 'Accredited Partners', 'Training and assessment partners', '', 3),
  ('star', 'Centres of Excellence', 'CoE administrators', '', 4),
  ('bank', 'Government Departments', 'Login for government departments', '', 5),
  ('group', 'PMKVY Implementation Partners', 'Login for PMKVY implementation partners', '', 6),
  ('pin', 'DSC / BDE', 'District Skill Coordinators and Business Development Executives', '', 7);

insert into public.board_members (name, detail, position, grp, photo_url, sort) values
  ('Shri. K. Biju IAS', 'Secretary (Skill Development), Government of Keralam', 'Chairman & Director', 'lead', '/assets/leaders/k-biju-ias.jpg', 1),
  ('Shri. V. T. Balram', 'MLA, Thrithala', 'Director', 'member', '/assets/leaders/v-t-balram.jpg', 9),
  ('Secretary (Finance Expenditure)', 'Finance Department', 'Director', 'office', '', 3),
  ('Special Secretary', 'Sports & Youth Affairs Department', 'Director', 'office', '', 4),
  ('Dr. Sriram Venkitaraman IAS', 'Managing Director, KASE', 'Director', 'lead', '/assets/leaders/dr-sriram-venkitaraman-ias.jpg', 2),
  ('Director', 'Industrial Training Department', 'Director', 'office', '', 6),
  ('Director', 'Industries & Commerce', 'Director', 'office', '', 5),
  ('Shri. G. Dinesh Kumar IFS', 'Chief Operating Officer, KASE', 'Director', 'lead', '/assets/leaders/g-dinesh-kumar-ifs.jpg', 8),
  ('Shri. Dilip Chenoy', '20 Sunder Nagar, New Delhi – 110 003', 'Director', 'member', '/assets/leaders/dilip-chenoy.jpg', 10),
  ('Chief Executive Officer (CEO)', 'Kerala Startup Mission', 'Director', 'office', '/assets/leaders/ceo-kerala-startup-mission.jpg', 7);

insert into public.team_groups (id, name, sort) values
  (1, 'Leadership', 1),
  (2, 'Managers & officers', 2),
  (3, 'Projects & engineering', 3),
  (4, 'Executives', 4),
  (5, 'District teams', 5),
  (6, 'Office support', 6);

insert into public.team_members (group_id, name, role, photo_url, sort) values
  (1, 'Dr. Sriram Venkitaraman IAS', 'Managing Director', '/assets/leaders/dr-sriram-venkitaraman-ias.jpg', 1),
  (1, 'Shri. G. Dinesh Kumar IFS', 'Chief Operating Officer', '/assets/leaders/g-dinesh-kumar-ifs.jpg', 2),
  (2, 'Smt. Sreeja G R', 'Finance Officer & Nodal Officer (i/c)', '', 3),
  (2, 'Dr. Vinutha H M', 'Senior Consultant (Documentation & Knowledge Sharing) & Manager (Curriculum Development)', '', 4),
  (2, 'Shri. Subin Das S', 'Manager (Operations, Strategy, IT & Administration)', '', 5),
  (2, 'Smt. Reshmi M B', 'Manager (HR and Placements)', '', 6),
  (2, 'Shri. Anoop P', 'Manager (Skill Convergence)', '', 7),
  (2, 'Smt. Smitha C', 'Manager in Charge (Projects)', '', 8),
  (2, 'Shri. Aneesh R', 'Accounts Manager', '', 9),
  (2, 'Smt. R K Lakshmi Priya', 'Assistant Manager (CSS)', '', 10),
  (3, 'Shri. P Vijayakumar', 'Divisional Accountant (Retainer)', '', 12),
  (3, 'Shri. Sivadutt S', 'Project Manager (Civil)', '', 13),
  (3, 'Shri. Jopaul P Vergil', 'Project Engineer (Civil)', '', 14),
  (3, 'Shri. Adityan A', 'Project Engineer (Electrical)', '', 15),
  (3, 'Shri. Hariprasad R', 'Facilities Coordinator', '', 16),
  (3, 'Shri. Ahmed Surjith', 'Executive (Projects – CoE)', '', 17),
  (4, 'Shri. Midhun M', 'Senior Executive (Accounts)', '', 18),
  (4, 'Shri. Anandhu Krishnan K S', 'Executive (Accreditation)', '', 19),
  (4, 'Shri. Abhilash A J', 'Executive (HR & Placements)', '', 20),
  (4, 'Shri. Amaljith A R', 'Executive (Placements)', '', 21),
  (4, 'Shri. Sidharth Sajan', 'Executive (Administration)', '', 22),
  (4, 'Shri. Harikrishnan M', 'Executive (Operations, Strategy & IT)', '', 23),
  (4, 'Smt. Malavika S', 'Executive (Curriculum Development)', '', 24),
  (4, 'Smt. Sneha R K', 'Executive (DSDP & Accreditation (i/c))', '', 26),
  (4, 'Smt. Lekshmi M C', 'Executive (Accounts)', '', 27),
  (4, 'Smt. Kavya J Mohan', 'Executive (Skill Convergence)', '', 28),
  (4, 'Smt. Dhanya Mohan S', 'Executive Assistant to MD', '', 29),
  (4, 'Smt. Praveena Sankar P', 'Executive Assistant to COO & Executive (Documentation – i/c)', '', 30),
  (5, 'Shri. Sarath S', 'Business Development Executive, Kollam', '', 31),
  (5, 'Smt. Soorya K R', 'Business Development Executive, Kozhikode', '', 32),
  (5, 'Smt. Sethulakshmi M', 'Business Development Executive, Palakkad', '', 33),
  (5, 'Shri. Moses Thikko R', 'District Skill Coordinator, Thiruvananthapuram', '', 34),
  (5, 'Smt. Abhi R Aravind', 'District Skill Coordinator, Kollam', '', 35),
  (5, 'Shri. Noble M George', 'District Skill Coordinator, Kottayam', '', 36),
  (5, 'Kum. Binu Simon', 'District Skill Coordinator, Ernakulam', '', 37),
  (5, 'Shri. Nidhin M G', 'District Skill Coordinator, Pathanamthitta', '', 38),
  (6, 'Smt. Yasoda N', 'Junior Executive (Reception & Operations)', '', 39),
  (6, 'Smt. Priya K', 'Data Entry Operator cum Telecaller', '', 40),
  (6, 'Shri. Sreekanth V', 'Office Assistant', '', 41),
  (6, 'Shri. Ratheesh Kumar V', 'Driver', '', 42);

insert into public.activities (icon, logo_url, title, description, url, sort) values
  ('image', '/assets/ksid/ksid-logo.png', 'Kerala State Institute of Design (KSID)', 'Established in 2008 in Kollam with guidance from NID Ahmedabad, the Kerala State Institute of Design (KSID) is an AICTE-approved, KTU-affiliated premier design institute under KASE, Government of Keralam.', '/ksid', 1),
  ('bank', '/assets/kase-logo.png', 'State Skill Development Mission & State Skill Secretariat', 'Nodal body for the convergence of all skill initiatives of the state.', '/about', 2),
  ('star', '/assets/coe-logo.png', 'Establishment of Centres of Excellence', 'KASE builds the infrastructure; industry partners train, certify and place.', '/centres-of-excellence', 3),
  ('pin', '', 'District Skill Development Centres (DSDCs)', 'Six district-level hubs connecting students, job seekers, training institutions, departments and industry.', '/dsdc', 4),
  ('globe', '', 'Skill India International Centre', 'Established by KASE and MSDE in Angamaly, the Skill India International Centre (SIIC) equips Keralam’s youth with industry and language skills for ethical overseas employment, initially focusing on Germany and the Gulf.', '/skill-india-international-centre', 5),
  ('shield', '', 'Accreditation of Training Providers', 'Courses of reputed institutions accredited through a high-level expert committee.', '/accredited-providers', 6),
  ('trophy', '/assets/indiaskills-logo.png', 'IndiaSkills Kerala', 'IndiaSkills is India’s national skill competition that identifies, nurtures and showcases skilled talent through competitive skill assessments, promoting excellence and preparing youth for national and international skill championships.', '/indiaskills', 7),
  ('book', '/assets/pmkvy-logo.png', 'Implementation of PMKVY', 'Facilitating the national flagship skilling scheme across Keralam.', '/pmkvy', 8),
  ('case', '/assets/pm-internship-logo.png', 'Implementation of PMIS', 'The Prime Minister Internship Scheme (PMIS) is a Government of India program that provides paid, real-world internships at top Indian companies to help youth gain practical work experience and improve employability.', '/pmis', 9),
  ('case', '', 'NAPS – Apprenticeship training', 'Promoting apprenticeship training under the National Apprenticeship Promotion Scheme (NAPS-2), with partial stipend support for apprentices.', 'https://www.apprenticeshipindia.gov.in', 10);

insert into public.centres (slug, name, tab_label, logo_url, location, card_summary, facts, body_html, cta_label, cta_url, sort, hero_url) values
  ('iiic', 'Indian Institute of Infrastructure and Construction (IIIC), Chavara', 'IIIC', '/assets/iiic-logo.png', 'Chavara, Kollam', 'Infrastructure & construction and tourism & hospitality training · Chavara, Kollam · In collaboration with ULCCS', array['Centre of Excellence of KASE','In collaboration with ULCCS','Infrastructure & Construction','Tourism & Hospitality']::text[], '<p>The Indian Institute of Infrastructure and Construction (IIIC), Chavara, is a Centre of Excellence established by Kerala Academy for Skills Excellence (KASE) in collaboration with the Uralungal Labour Contract Co-operative Society Ltd. (ULCCS), with the objective of developing a skilled and industry-ready workforce through specialised, industry-oriented skill development programmes.</p>
<p>Located at Chavara in Kollam district, IIIC has been developed as a specialised institution for imparting skill-based training in various occupational domains. The institute provides an environment that integrates theoretical instruction with practical training, enabling candidates to acquire the technical knowledge and occupational competencies required by different industries.</p>
<p>In the Infrastructure and Construction sector, IIIC offers specialised training programmes covering various aspects of construction and infrastructure development. Its training approach emphasises practical exposure, the use of relevant equipment and technologies, and the development of competencies aligned with industry requirements. The institute also promotes exposure to emerging technologies and contemporary practices in the construction sector.</p>
<p>In addition to its activities in the construction sector, IIIC also undertakes skill development programmes in Tourism and Hospitality, addressing the growing demand for trained personnel in these sectors.</p>
<p>Through its training activities, specialised infrastructure and institutional collaboration with ULCCS, IIIC contributes to developing qualified manpower across diverse industry sectors. The institute plays an important role in bridging skill gaps, promoting industry-oriented training and enhancing employment opportunities for aspiring candidates.</p>', 'PMKVY 4.0 admissions at IIIC', '/pmkvy', 1, '/assets/centres/iiic-campus.jpg'),
  ('espoir', 'ESPOiR', 'ESPOiR', '/assets/espoir-logo.png', 'INKEL Tower 1, Angamaly', 'Oil & gas skills, plus healthcare through the Certified Nursing Assistant course · INKEL Tower 1, Angamaly · Operated by M/s. ERAM Technologies Pvt. Ltd.', array['Centre of Excellence of KASE','Operated by M/s. ERAM Technologies Pvt. Ltd.','Oil & Gas','Healthcare – Certified Nursing Assistant']::text[], '<p>The Centre of Excellence operated by M/s. ERAM Technologies Pvt. Ltd. (ESPOiR) at INKEL Tower 1, Angamaly, focuses primarily on developing skilled human resources for the Oil and Gas sector through specialised and industry-oriented skill development programmes. The centre aims to address the technical skill requirements of the industry by providing structured training and practical exposure to candidates, enabling them to acquire the knowledge and occupational competencies required for employment in this sector.</p>
<p>The training activities are designed to familiarise candidates with relevant technical practices, equipment and operational requirements of the Oil and Gas industry. Through specialised training facilities and practical learning opportunities, the centre seeks to strengthen the technical capabilities of candidates and improve their preparedness for industry requirements.</p>
<p>In addition to its primary focus on the Oil and Gas sector, ESPOiR also undertakes skill development in the Healthcare sector through the Certified Nursing Assistant (CNA) course.</p>
<p>Through these initiatives, the centre contributes to KASE’s efforts to promote specialised, employment-oriented skill development and develop a workforce equipped with competencies relevant to industry requirements.</p>', 'PMKVY 4.0 admissions at ESPOiR', '/pmkvy', 2, '/assets/centres/espoir-campus.jpg');

insert into public.partners (name, note, logo_url, logo_framed, url, sort, kind) values
  ('ULCCS Ltd.', 'Partner behind the Indian Institute of Infrastructure and Construction (IIIC), a KASE Centre of Excellence', '/assets/ulccs-logo.png', false, '', 1, 'mou'),
  ('Eram Holdings', 'Group behind ESPOiR, a KASE Centre of Excellence at Angamaly', '/assets/eram-holdings-logo.png', false, '', 2, 'mou'),
  ('CII', '', '/assets/cii-logo.png', false, '', 10, 'consulting'),
  ('CII Gulf', '', '/assets/cii-logo.png', false, '', 11, 'consulting');

insert into public.providers (name, logo_url, url, sort) values
  ('Tally Education Pvt. Ltd. (TEPL)', '/assets/tepl-tally-education-logo.png', '', 1);

insert into public.notifications (title, category, published_on, url, sort) values
  ('KASE invites sealed tenders for hiring of A/C cars', 'Tenders', null, '', 1);

insert into public.content_blocks (badge, is_open, title, page, section, kind, body_html, sort) values
  ('', false, '', 'about', 'why', 'text', '<p>With the objective of skilling the young workforce of Keralam and elevating their skills to global standards for employment in India and abroad, the Government of Keralam has set up Kerala Academy for Skills Excellence (KASE), a non-profit company, as the nodal agency for facilitating and coordinating various skill development initiatives of the state.</p>
<p>It is incorporated to pursue its main objectives to promote, establish, set up, monitor, govern and regulate institutions and academies for skills excellence for the development of core employability skills, competency standards, and for promoting technology that meets the demands of various industries globally. KASE is designated as the State Skill Development Mission as per G.O.(Rt) No.1501/16/LBR dated 02.12.2016, to function as the nodal body for the convergence of all skill initiatives of the state.</p>
<p>Considering the peculiar demographic characteristics of the state of Keralam, unique skilling models have been adopted by KASE with industry tie-ups and placement linkages, and various such skill development programmes initiated by KASE are under implementation. These programmes stand out from the skill development initiatives in other states in India.</p>
<p>Kerala Academy for Skills Excellence (KASE), the State Skill Development Mission of Government of Keralam, under the Department of Labour and Skills, is implementing various skill development initiatives in Keralam to help develop an industry-ready workforce.</p>', 1),
  ('', false, 'Admissions open', 'pmkvy', 'glance', 'callout', 'ongoing PMKVY 4.0 batches at IIIC, ESPOiR and in the caregiving sector.', 5),
  ('', false, 'About the scheme', 'pmkvy', 'about', 'text', '<p>Launched in 2015 by the Ministry of Skill Development and Entrepreneurship (MSDE), PMKVY aims to empower Indian youth with industry-relevant skill training, enhancing their employability and access to better livelihoods. It bridges the gap between the skills of the workforce and the requirements of industry through structured training, assessment and certification – for fresh entrants acquiring new skills, and for experienced workers upgrading and formally recognising their competencies. Through PMKVY, the Government of India seeks to create a skilled, productive and industry-ready workforce for domestic and global labour markets.</p>', 6),
  ('4 phases', true, 'Evolution of PMKVY', 'pmkvy', 'about', 'accordion', '<div class="timeline">
<div><b>PMKVY 1.0</b><em>2015–2016</em><p>Initial rollout of skill training and certification, including Short-Term Training and Recognition of Prior Learning (RPL).</p></div>
<div><b>PMKVY 2.0</b><em>2016–2020</em><p>Expansion of geographical and sectoral coverage, with greater emphasis on industry engagement, training quality and employability.</p></div>
<div><b>PMKVY 3.0</b><em>2020–2021</em><p>A more demand-driven, district-oriented approach, with attention to local skill requirements and decentralised implementation.</p></div>
<div><b>PMKVY 4.0</b><em>FY 2022–23 onwards</em><p>New-age and futuristic skills, technology-enabled implementation, industry partnerships, practical exposure and improved employment outcomes.</p></div>
</div>', 7),
  ('2', false, 'Key components: STT and RPL', 'pmkvy', 'about', 'accordion', '<div class="cols2 prose">
<div><p><strong>Short-Term Training (STT)</strong> is designed for individuals, including school or college dropouts and unemployed persons, who seek to acquire skills for employment. Training is delivered through approved Training Centres in accordance with industry-relevant qualifications aligned with the National Skills Qualifications Framework (NSQF). Depending on the qualification and applicable guidelines, it may include theory, practical sessions, soft skills, employability modules and On-the-Job Training (OJT).</p></div>
<div><p><strong>Recognition of Prior Learning (RPL)</strong> formally recognises the existing skills, knowledge and competencies of individuals acquired through informal, non-formal or experiential learning. Through assessment and certification, RPL provides formal recognition of competencies and can help workers identify opportunities for upskilling and reskilling.</p></div>
</div>', 8),
  ('7 focus areas', false, 'PMKVY 4.0 – a focus on future-ready skills', 'pmkvy', 'about', 'accordion', '<p class="lede" style="margin-bottom:14px">Implemented from Financial Year 2022–23 onwards, PMKVY 4.0 adopts a demand-driven, technology-enabled and candidate-centric approach, with emphasis on skills for emerging technologies, evolving industry requirements and future employment.</p>
<ul class="feature-list">
<li><strong>New-age and futuristic skills</strong>AI, Machine Learning, Robotics, Drone Technology, IoT, Cybersecurity, 5G and other emerging technologies.</li>
<li><strong>Green and sustainable skills</strong>Renewable energy, solar technology, electric vehicles and other green-economy occupations.</li>
<li><strong>Industry-oriented training</strong>Alignment with Sector Skill Councils, employers and recognised Awarding Bodies.</li>
<li><strong>On-the-Job Training</strong>Practical workplace exposure in applicable courses to strengthen job readiness.</li>
<li><strong>Digital implementation</strong>Skill India Digital Hub (SIDH) for registration, onboarding, batches and attendance.</li>
<li><strong>Quality assurance</strong>Training, assessment and certification to NSQF-aligned qualifications and QA requirements.</li>
<li><strong>Diverse career pathways</strong>Wage employment, self-employment, entrepreneurship, apprenticeship and other livelihoods.</li>
</ul>
<p class="foot-note">MSDE has indicated that more than 600 new-age and futuristic courses have been introduced under PMKVY 4.0 nationally. This is a national figure, not the number of courses available in Keralam.</p>', 9),
  ('', false, 'Skill India Digital Hub (SIDH)', 'pmkvy', 'about', 'accordion', '<p>The Skill India Digital Hub is the unified digital platform developed by MSDE to integrate the skilling, education, employment and entrepreneurship ecosystem. Under PMKVY 4.0, SIDH is the principal platform for candidate registration, Training Centre onboarding, course and batch management, attendance monitoring and assessment and certification processes.</p>
<p>The platform also connects trained candidates with employment and apprenticeship opportunities and prospective employers, strengthening the link between skill training and livelihood outcomes.</p>', 10),
  ('7', false, 'Objectives and expected outcomes', 'pmkvy', 'about', 'accordion', '<ul class="checks">
<li>Enhance the employability of youth through industry-relevant skill training.</li>
<li>Bridge the gap between industry requirements and the skills available in the workforce.</li>
<li>Promote recognition, upskilling and reskilling of existing workers.</li>
<li>Improve access to employment, apprenticeship and livelihood opportunities.</li>
<li>Encourage greater participation of industry in skill development.</li>
<li>Strengthen the availability of skilled manpower across emerging and traditional sectors.</li>
<li>Support the development of a skilled, productive and future-ready workforce.</li>
</ul>', 11),
  ('', false, 'Implementation in Keralam', 'pmkvy', 'kerala', 'text', '<p>KASE – the State Skill Development Mission (SSDM) and State Skill Secretariat under the Department of Labour and Skills – coordinates and facilitates the implementation of centrally sponsored skill development initiatives in Keralam. Through PMKVY, it delivers structured skill training with government institutions, Industrial Training Institutes (ITIs), educational institutions, approved training partners and other eligible organisations.</p>
<p>The approach focuses on identifying sector-specific skill requirements, mobilising eligible candidates, onboarding and accrediting Training Centres, ensuring qualified trainers, monitoring training delivery and coordinating assessment and certification – aligned with employment opportunities in Keralam and elsewhere.</p>
<h3 style="font-size:22px;margin:24px 0 6px">PMKVY 4.0 – implementation by KASE</h3>
<p>MSDE sanctioned training targets to KASE under PMKVY 4.0 vide Order No. SCH-11/8/2023-O/o PMKVY dated 31 October 2025. The current phase focuses on selected priority interventions, including training through KASE’s Centres of Excellence and specialised caregiving programmes.</p>', 12),
  ('', false, '', 'pmkvy', 'kerala', 'text_after', '<p>IIIC and ESPOiR are Centres of Excellence of KASE, and the approved courses will be delivered through these centres. The caregiving intervention has been prioritised in view of the growing demand for caregivers in Keralam, particularly to support the care needs of the state’s ageing population.</p>', 13),
  ('9', false, 'Major activities undertaken by KASE', 'pmkvy', 'kerala', 'accordion', '<ul class="checks">
<li>Identification and mapping of suitable Training Centres across the state.</li>
<li>Coordination with government institutions, ITIs, educational institutions and other eligible organisations.</li>
<li>Facilitation of Training Centre registration, accreditation and affiliation through SIDH.</li>
<li>Identification and nomination of eligible trainers for Training of Trainers (ToT) programmes.</li>
<li>Mobilisation, counselling and registration of eligible candidates.</li>
<li>Facilitation of batch creation and commencement of training.</li>
<li>Monitoring of training delivery and attendance through prescribed digital systems, including the Aadhaar Enabled Biometric Attendance System (AEBAS), wherever applicable.</li>
<li>Coordination with Sector Skill Councils and Awarding Bodies for training, assessment and certification.</li>
<li>Facilitation of On-the-Job Training and industry linkages to improve practical exposure and employment prospects.</li>
</ul>', 14),
  ('', false, 'Training sectors and job roles', 'pmkvy', 'sectors', 'text', '<p>PMKVY 4.0 offers opportunities across traditional as well as emerging and futuristic domains. The specific sectors and job roles available in Keralam depend on the courses approved and affiliated at the respective Training Centres.</p>', 15),
  ('', false, '', 'pmkvy', 'sectors', 'note', 'Courses are aligned with applicable NSQF requirements and impart occupational competencies in accordance with prescribed qualification standards.', 16),
  ('', false, 'Implementation statistics – Keralam', 'pmkvy', 'stats', 'text', '<p>These figures have different scopes – overall PMKVY performance reported by MSDE for Keralam, and KASE’s own PMKVY 4.0 allocation – and should not be combined.</p>', 17),
  ('', true, 'PMKVY 2.0 & 3.0', 'pmkvy', 'stats', 'tab', '<div class="scroll"><table class="stack">
<thead><tr><th>Scheme</th><th class="n">Enrolled</th><th class="n">Trained</th><th class="n">Assessed</th><th class="n">Certified</th><th class="n">Reported placements</th></tr></thead>
<tbody>
<tr><td>PMKVY 2.0 (STT)</td><td class="n">25,159</td><td class="n">24,362</td><td class="n">20,111</td><td class="n">17,836</td><td class="n">4,860</td></tr>
<tr><td>PMKVY 3.0 (STT)</td><td class="n">2,330</td><td class="n">2,319</td><td class="n">1,940</td><td class="n">1,765</td><td class="n">610</td></tr>
<tr><td>PMKVY 3.0 (RPL)</td><td class="n">2,788</td><td class="n">2,655</td><td class="n">1,943</td><td class="n">1,754</td><td class="n">NA</td></tr>
<tr class="total"><td>Total</td><td class="n">30,277</td><td class="n">29,336</td><td class="n">23,994</td><td class="n">21,355</td><td class="n">5,470</td></tr>
</tbody>
</table></div>', 18),
  ('', false, 'By sector', 'pmkvy', 'stats', 'tab', '{{sector_table}}', 19),
  ('', false, 'Highlights', 'pmkvy', 'stats', 'tab', '<div class="scroll"><table class="stack">
<tbody>
<tr><th scope="row" data-l="">Top 5 sectors</th><td data-l="Details">Apparel, Electronics &amp; Hardware, Logistics, IT-ITeS, Retail</td></tr>
<tr><th scope="row" data-l="">Highest training coverage</th><td data-l="Details">Apparel and Electronics &amp; Hardware together account for more than a third of candidates across all sectors</td></tr>
<tr><th scope="row" data-l="">Districts with multi-sector coverage</th><td data-l="Details">Thiruvananthapuram, Ernakulam, Kollam, Kozhikode, Palakkad, Thrissur, Kannur and Alappuzha</td></tr>
<tr><th scope="row" data-l="">Major employment-oriented sectors</th><td data-l="Details">Apparel, Electronics, Logistics, Retail, Hospitality, Telecom, Healthcare and BFSI</td></tr>
<tr><th scope="row" data-l="">Traditional &amp; livelihood sectors</th><td data-l="Details">Agriculture, Handicrafts, Textile &amp; Handloom, Rubber and Food Processing</td></tr>
<tr><th scope="row" data-l="">Industrial trades</th><td data-l="Details">Capital Goods, Automotive, Construction, Infrastructure Equipment, Iron &amp; Steel and Plumbing</td></tr>
</tbody>
</table></div>', 20),
  ('', false, 'Year-wise', 'pmkvy', 'stats', 'tab', '<div class="scroll"><table class="stack" style="max-width:720px">
<thead><tr><th>Financial year</th><th class="n">Trained</th><th class="n">Certified</th></tr></thead>
<tbody>
<tr><td>2021 to 2025</td><td class="n">29,336</td><td class="n">21,355</td></tr>
<tr><td>2026–27*</td><td class="n">349*</td><td class="n">294*</td></tr>
<tr class="total"><td>Total</td><td class="n">29,685</td><td class="n">21,649</td></tr>
</tbody>
</table></div>
<p class="foot-note">*Trainings are still ongoing and admissions to the newly allocated targets are in progress.</p>', 21),
  ('', false, 'KASE 4.0 sanction', 'pmkvy', 'stats', 'tab', '<p class="lede" style="margin-bottom:12px">Data as per PMKVY 4.0 sanction orders, from the October 2025 allocation onwards.</p>
<div class="scroll"><table class="stack" style="max-width:720px">
<thead><tr><th>Indicator</th><th class="n">Sanctioned allocation</th></tr></thead>
<tbody>
<tr><td>Training targets</td><td class="n">16,740</td></tr>
<tr><td>Training batches</td><td class="n">568</td></tr>
<tr><td>Training Centres</td><td class="n">135</td></tr>
<tr><td>Sectors</td><td class="n">20</td></tr>
<tr><td>Job roles</td><td class="n">62</td></tr>
</tbody>
</table></div>', 22),
  ('', false, 'Proposed', 'siic', 'overview', 'status', 'In partnership with MSDE, Government of India', 1),
  ('', false, 'Location', 'siic', 'facts', 'fact', 'Inkel Towers, Angamaly, Ernakulam', 2),
  ('', false, 'Space', 'siic', 'facts', 'fact', 'About 20,000 sq. ft., owned by KASE', 3),
  ('', false, 'Partner', 'siic', 'facts', 'fact', 'Ministry of Skill Development and Entrepreneurship (MSDE), Government of India', 4),
  ('', false, 'Priority destinations', 'siic', 'facts', 'fact', 'Gulf region and Germany', 5),
  ('', false, 'About the Centre', 'siic', 'about', 'text', '<p>The Government of Keralam, through the Kerala Academy for Skills Excellence (KASE), proposes to establish a Skill India International Centre (SIIC) in the State in partnership with the Ministry of Skill Development and Entrepreneurship (MSDE), Government of India. The Centre is proposed to be set up at Inkel Towers, Angamaly, Ernakulam, utilising approximately 20,000 sq. ft. of space owned by KASE, which has been allocated for this purpose.</p>
<p>The initiative aims to enhance the global employability of Keralam’s skilled workforce by preparing candidates for international employment opportunities through structured, demand-driven and industry-aligned skill development programmes.</p>
<p>The Centre will function as a facilitation and coordination hub for international mobility, focusing on identifying overseas employment opportunities, preparing candidates to meet destination-country skill requirements, and strengthening linkages with international employers and industry partners. Its activities will include domain-specific skill training, foreign language proficiency, soft skills, cultural orientation, pre-departure training and facilitation of ethical overseas employment pathways.</p>
<p>The SIIC will operate in coordination with MSDE, international industry partners, employers, Sector Skill Councils and the State’s existing skilling institutions. It will leverage the existing training infrastructure and expertise of the State to develop a pool of internationally employable candidates, with training programmes aligned to verified overseas demand.</p>
<p>The proposed SIIC in Keralam will initially focus on the Gulf region and Germany as priority international destinations, leveraging Keralam’s established overseas employment linkages and emerging opportunities for skilled workforce mobility to Germany. Special emphasis will be given to foreign language training, particularly German, and destination-specific skill and pre-departure preparation.</p>
<p>Through this initiative, KASE aims to strengthen Keralam’s international skilling ecosystem and facilitate safe, ethical and sustainable overseas employment opportunities for the State’s youth.</p>', 6),
  ('', false, 'Domain-specific skill training', 'siic', 'activities', 'item', '', 7),
  ('', false, 'Foreign language proficiency, especially German', 'siic', 'activities', 'item', '', 8),
  ('', false, 'Soft skills', 'siic', 'activities', 'item', '', 9),
  ('', false, 'Cultural orientation', 'siic', 'activities', 'item', '', 10),
  ('', false, 'Pre-departure training', 'siic', 'activities', 'item', '', 11),
  ('', false, 'Facilitation of ethical overseas employment pathways', 'siic', 'activities', 'item', '', 12),
  ('', false, 'MSDE, Government of India', 'siic', 'partners', 'item', '', 13),
  ('', false, 'International industry partners', 'siic', 'partners', 'item', '', 14),
  ('', false, 'Employers', 'siic', 'partners', 'item', '', 15),
  ('', false, 'Sector Skill Councils', 'siic', 'partners', 'item', '', 16),
  ('', false, 'Keralam’s existing skilling institutions', 'siic', 'partners', 'item', '', 17),
  ('Pilot Project Extension, FY 2025–26 & 2026–27', false, '1.10 lakh', 'pmis', 'glance', 'stat', 'Internship opportunities', 1),
  ('Paid every month via Direct Benefit Transfer', false, '₹9,000', 'pmis', 'glance', 'stat', 'Monthly financial assistance', 2),
  ('Paid in two instalments of ₹3,000', false, '₹6,000', 'pmis', 'glance', 'stat', 'One-time incidental grant', 3),
  ('At least half in a real working environment', false, '6–9 months', 'pmis', 'glance', 'stat', 'Internship duration', 4),
  ('', false, 'Overview', 'pmis', 'overview', 'text', '<p>The Prime Minister Internship Scheme (PMIS) is a flagship initiative of the Ministry of Corporate Affairs (MCA), Government of India, aimed at bridging the gap between academic learning and industry requirements. Under the Pilot Project Extension (FY 2025–26 &amp; 2026–27, extended through December 2026), the scheme offers 1.10 lakh structured internship opportunities across top companies in India, enabling youth to gain practical workplace exposure and enhance their employability.</p>
<p>In Keralam, the Kerala Academy for Skills Excellence (KASE) – the State Skill Development Mission – coordinates state-level outreach, industry alignment and facilitation alongside MCA and District Nodal Officers.</p>', 5),
  ('', false, 'Internship duration', 'pmis', 'benefits', 'feature', '6 or 9 months, depending on sector and company requirements, with at least 50% of the tenure spent in an actual, real-life working environment rather than classroom instruction.', 6),
  ('', false, 'Monthly financial assistance', 'pmis', 'benefits', 'feature', '₹9,000 per month via Direct Benefit Transfer (DBT): ₹8,100 per month contributed by the Government of India and ₹900 per month (10%) contributed by the partner company.', 7),
  ('', false, 'One-time incidental grant', 'pmis', 'benefits', 'feature', '₹6,000 disbursed via DBT in two tranches: ₹3,000 within 15 days of joining and ₹3,000 upon completing 3 months.', 8),
  ('', false, 'Insurance coverage', 'pmis', 'benefits', 'feature', 'Government-funded life and personal accident insurance coverage, equivalent to PMJJBY and PMSBY.', 9),
  ('', false, 'Certification', 'pmis', 'benefits', 'feature', 'An official Certificate of Completion issued by the partner company upon successful completion of the internship.', 10),
  ('', false, 'Age and nationality', 'pmis', 'eligibility', 'feature', '18 to 25 years (as on the date of application) and of Indian nationality.', 11),
  ('', false, 'Employment status', 'pmis', 'eligibility', 'feature', 'Must not be engaged in full-time employment.', 12),
  ('', false, 'Educational qualification', 'pmis', 'eligibility', 'feature', 'Passed 10th (High School), 12th (Higher Secondary), ITI Certificate, Polytechnic Diploma, or an undergraduate/postgraduate degree (BA, B.Sc., B.Com, BCA, BBA, B.Pharma, B.E./B.Tech, MA, M.Sc., M.Com, MCA, M.Tech, etc.).', 13),
  ('', false, 'Academic status', 'pmis', 'eligibility', 'feature', 'Must not be in full-time education, except those enrolled in online/distance learning programmes or final-year full-time UG/PG students (subject to separate MCA guidelines).', 14),
  ('', false, 'Graduates/postgraduates from IITs, IIMs, National Law Universities (NLUs), IISER, NIDs, IIITs and IISc.', 'pmis', 'not_eligible', 'item', '', 15),
  ('', false, 'Holders of professional/advanced degrees such as CA, CMA, CS, MBBS, BDS, MD, MS, MBA (or equivalent), M.Phil. and Ph.D.', 'pmis', 'not_eligible', 'item', '', 16),
  ('', false, 'Candidates currently undergoing any Central or State Government skill, apprenticeship or internship scheme, or who have completed training under NATS or NAPS.', 'pmis', 'not_eligible', 'item', '', 17),
  ('', false, 'Candidates whose immediate family (self, parents or spouse) had an annual income above ₹12 lakh in the preceding financial year, or whose immediate family member is a permanent/regular Government employee (Central, State, UT, PSU, statutory body or local body).', 'pmis', 'not_eligible', 'item', '', 18),
  ('', false, 'Register and complete e-KYC', 'pmis', 'apply', 'step', 'Visit the official portal at <a href="https://pminternship.mca.gov.in/" target="_blank" rel="noopener noreferrer">pminternship.mca.gov.in</a> and complete Aadhaar-based e-KYC authentication.', 19),
  ('', false, 'Build your profile', 'pmis', 'apply', 'step', 'Enter personal, academic and certification details to auto-generate a portal resume, and submit the eligibility self-declaration.', 20),
  ('', false, 'Browse and apply', 'pmis', 'apply', 'step', 'Filter opportunities by State, District, Sector and Functional Role, and submit applications on a rolling basis.', 21),
  ('', false, 'Accept the offer and join', 'pmis', 'apply', 'step', 'Receive shortlisting and selection offers directly on the portal, convey acceptance within the stipulated timeline, and report to the host company.', 22),
  ('', false, 'Eligible organisations', 'pmis', 'companies', 'feature', 'Companies with CSR expenditure over the last three financial years (the top 2,000 CSR spenders, companies with annual turnover above ₹1,000 crore or net worth above ₹500 crore, and firms in under-represented sectors), as well as MCA-approved Professional Associations, GCCs, SEZs, Statutory Authorities, selected MSMEs via Sectoral Associations, and State-nominated enterprises.', 23),
  ('', false, 'Intake ceiling', 'pmis', 'companies', 'feature', 'Up to 15% of total payroll strength (regular and contractual staff), deployable within the organisation, group entities, or forward/backward supply-chain partners (subsidiaries, vendors, suppliers).', 24),
  ('', false, 'Key compliance', 'pmis', 'companies', 'feature', 'Establish an internal PMIS Cell, assign workplace mentors, upload the company’s ₹900 per month share before the 5th of every month, submit Quarterly Performance Reports (QPRs), and issue completion certificates.', 25),
  ('https://pminternship.mca.gov.in/', false, 'Official PMIS portal', 'pmis', 'portal', 'link', 'Register, browse internships and apply at the Ministry of Corporate Affairs portal.', 26),
  ('', false, 'The KSID campus at Chandanathope, Kollam', 'ksid', 'media', 'hero_image', '/assets/ksid/ksid-campus.jpg', 1),
  ('', false, 'Kerala State Institute of Design logo', 'ksid', 'media', 'logo', '/assets/ksid/ksid-logo.png', 2),
  ('https://ksid.ac.in/', false, 'Visit the official KSID website', 'ksid', 'media', 'link', '', 3),
  ('', false, 'Established', 'ksid', 'facts', 'fact', '2008, by the Government of Keralam', 4),
  ('', false, 'Academic guidance', 'ksid', 'facts', 'fact', 'National Institute of Design (NID), Ahmedabad', 5),
  ('', false, 'Approval & affiliation', 'ksid', 'facts', 'fact', 'AICTE-approved · affiliated to APJ Abdul Kalam Technological University (KTU)', 6),
  ('', false, 'Programme', 'ksid', 'facts', 'fact', 'Bachelor of Design (B.Des.) – admissions via KS-DAT / LBS Centre for Science and Technology', 7),
  ('', false, 'Campus', 'ksid', 'facts', 'fact', '4.5-acre green campus, Chandanathope, Kollam', 8),
  ('', false, 'Overview and history', 'ksid', 'overview', 'text', '<p>The Kerala State Institute of Design (KSID) is a premier design education, research and innovation institution established by the Government of Keralam in 2008 with academic and technical guidance from the National Institute of Design (NID), Ahmedabad.</p>
<p>Operating as a unit of KASE under the Department of Labour and Skills, Government of Keralam, KSID is AICTE-approved and affiliated with APJ Abdul Kalam Technological University (KTU), offering undergraduate Bachelor of Design (B.Des.) programmes, with admissions coordinated via KS-DAT / LBS Centre for Science and Technology.</p>', 9),
  ('', false, 'Vision', 'ksid', 'vision', 'text', 'To be a globally recognized centre of excellence in design education, fostering innovation, creativity, and sustainable design practices that shape the future of Indian design and contribute to the nation’s cultural and economic development.', 10),
  ('', false, 'Providing world-class design education that blends traditional Indian aesthetics with contemporary global design practices', 'ksid', 'mission', 'item', '', 11),
  ('', false, 'Nurturing creative talent through a rigorous, industry-aligned curriculum emphasizing critical thinking, problem-solving, and innovation', 'ksid', 'mission', 'item', '', 12),
  ('', false, 'Fostering sustainable and socially responsible design practices that address real-world challenges', 'ksid', 'mission', 'item', '', 13),
  ('', false, 'Creating partnerships with industry, academia, and communities to promote design thinking and innovation', 'ksid', 'mission', 'item', '', 14),
  ('', false, 'Developing culturally rooted, globally aware designers equipped to lead in an evolving design landscape', 'ksid', 'mission', 'item', '', 15),
  ('', false, 'Promoting research, experimentation, and interdisciplinary collaboration in design education', 'ksid', 'mission', 'item', '', 16),
  ('', false, 'Campus and facilities', 'ksid', 'campus', 'text', '<p>Situated on a 4.5-acre green campus at Chandanathope, Kollam, Keralam, KSID combines studio-based learning, hands-on workshops, and a collaborative campus environment.</p>', 17),
  ('', false, 'Design studios', 'ksid', 'facilities', 'feature', 'Dedicated spaces for product, textile, apparel, and communication design', 18),
  ('', false, 'Specialised workshops', 'ksid', 'facilities', 'feature', 'Facilities for wood, metal, clay, material exploration, and product prototyping', 19),
  ('', false, 'Digital infrastructure', 'ksid', 'facilities', 'feature', 'Computer laboratories with high-performance workstations and design software', 20),
  ('', false, 'Photography & media facilities', 'ksid', 'facilities', 'feature', 'Spaces for photography, video production, digital editing, and visual communication', 21),
  ('', false, 'Library & learning resources', 'ksid', 'facilities', 'feature', 'Academic collections supporting design research and creative exploration', 22),
  ('', false, 'Seminar & collaborative spaces', 'ksid', 'facilities', 'feature', 'Venues for lectures, workshops, exhibitions, discussions, and industry interactions', 23),
  ('', false, 'Student activities', 'ksid', 'facilities', 'feature', 'Platforms for cultural events, sports, film screenings, design talks, and student-led initiatives', 24),
  ('', false, 'Highlights and achievements', 'ksid', 'highlights', 'text', '<p>KSID actively engages in national and state design ecosystems – including Huddle Global, DISHA, and campus placements.</p>', 25),
  ('', false, 'Medallion for Excellence in Graphic Design Technology at the IndiaSkills 2025–26 Regional Competition (Southern Region), Hyderabad', 'ksid', 'highlights', 'item', '', 26),
  ('', false, 'Third Place at the Dakar 2026 Youth Olympic Games Medal Design Competition', 'ksid', 'highlights', 'item', '', 27),
  ('', false, 'Address', 'ksid', 'contact', 'address', 'KSID Rd, Chandanathope, Kollam, Keralam – 691014, India', 28),
  ('', false, 'Website', 'ksid', 'contact', 'website', 'https://ksid.ac.in/', 29),
  ('', false, 'Phone', 'ksid', 'contact', 'phone', '0474 271 9193', 30),
  ('', false, 'Email', 'ksid', 'contact', 'email', 'info@ksid.ac.in', 31),
  ('', false, 'Dr. Manoj Kumar K', 'ksid', 'contact', 'official', 'Principal & Appellate Authority', 32),
  ('', false, 'Sri. Ajayakumar G', 'ksid', 'contact', 'official', 'Administrative Officer & SPIO', 33),
  ('', false, 'IndiaSkills logo', 'indiaskills', 'media', 'logo', '/assets/indiaskills-logo.png', 1),
  ('South Zone 2025–26', false, '3 · 2 · 1', 'indiaskills', 'glance', 'stat', 'Gold, silver and bronze medals', 1),
  ('IndiaSkills 2025–26', false, 'Silver', 'indiaskills', 'glance', 'stat', 'National medal in Cyber Security', 2),
  ('Qualified 2026', false, 'WorldSkills 2026', 'indiaskills', 'glance', 'stat', 'Harisankar R.S. selected to represent India', 3),
  ('IndiaSkills 2023–24', false, '12', 'indiaskills', 'glance', 'stat', 'National medal winners from Keralam', 4),
  ('', false, 'Overview', 'indiaskills', 'overview', 'text', '<p>Organized nationally by the National Skill Development Corporation (NSDC) under the Ministry of Skill Development and Entrepreneurship (MSDE), IndiaSkills is India''s premier skill competition and a pathway to the international WorldSkills competition.</p><p>In Keralam, the Kerala Academy for Skills Excellence (KASE) – functioning as the State Skill Development Mission and State Skill Secretariat – leads the state-level competition in coordination with the Industrial Training Department, State Employment &amp; Skills Department, Government of Keralam, Sector Skill Councils (SSCs), educational institutions, and industry partners.</p>', 1),
  ('', false, 'South Zone Regional Competition', 'indiaskills', 'sz25', 'text', '<p>The Keralam contingent achieved a strong medal tally across technical, creative, and service trades at the South Zone Regional Competition.</p>', 1),
  ('gold', false, 'Cyber Security', 'indiaskills', 'sz25', 'medal', 'Harisankar R.S. &amp; Aswin B.', 2),
  ('gold', false, 'Floristry', 'indiaskills', 'sz25', 'medal', 'Harinanda S.K.', 3),
  ('gold', false, 'Web Technology', 'indiaskills', 'sz25', 'medal', 'Avneeth Hareesh', 4),
  ('silver', false, 'Joinery', 'indiaskills', 'sz25', 'medal', 'Siddarth R.', 5),
  ('silver', false, 'Web Technology', 'indiaskills', 'sz25', 'medal', 'Jishith M.P.', 6),
  ('bronze', false, 'Jewellery', 'indiaskills', 'sz25', 'medal', 'Fathima Saja', 7),
  ('', false, 'Medallions of Excellence', 'indiaskills', 'sz25', 'medallions', 'Electronics|Painting and Decorating|Landscape Gardening|IT Network Systems|Graphic Design Technology|Health and Social Care|Logistics', 8),
  ('', false, 'National Competition &amp; WorldSkills qualification', 'indiaskills', 'nat25', 'text', '<p>The National Competition took place in Greater Noida, Uttar Pradesh, from 29 March to 2 April 2026. The Keralam contingent was accompanied by State Official Mr. Subin Das S. (Manager, Operations &amp; Strategy, KASE) and Team Leader Mrs. Linimol KK (Women ITI Kozhikode).</p>', 1),
  ('silver', false, 'National medal', 'indiaskills', 'nat25', 'result', 'Aswin B. and Harisankar R.S. won the <strong>Silver Medal in Cyber Security</strong>.', 2),
  ('world', false, 'WorldSkills 2026 qualification', 'indiaskills', 'nat25', 'result', 'Following this performance, <strong>Harisankar R.S.</strong> earned selection to represent India at the WorldSkills 2026 international competition.', 3),
  ('', false, 'Keralam State Competition &amp; national delegation', 'indiaskills', 'recap23', 'text', '<p>The 2023–24 state competition was organized across Screening, Zonal, and State levels under KASE''s leadership across Government ITIs, colleges, and partner venues.</p>', 1),
  ('', false, 'Pre-screening', 'indiaskills', 'recap23', 'stage', '580 contestants · 38 trades', 2),
  ('4 May 2024', false, 'Screening', 'indiaskills', 'recap23', 'stage', '123 contestants · 6 trades', 3),
  ('7 May 2024', false, 'Zonal rounds', 'indiaskills', 'recap23', 'stage', '232 contestants · 20 trades', 4),
  ('9–10 May 2024', false, 'State rounds', 'indiaskills', 'recap23', 'stage', '155 contestants · 37 trades', 5),
  ('', false, '31', 'indiaskills', 'recap23', 'fact', 'State winners advanced to the National Competition, hosted across locations including Delhi and Bangalore from 14 May 2024, following the inaugural ceremony at Yashobhoomi, Dwarka, New Delhi.', 6),
  ('', false, '12', 'indiaskills', 'recap23', 'fact', 'Contestants from Keralam (including 3 representing via SSCs) won 1 Gold, 5 Bronze and 6 Medallions of Excellence at the national level, with national winners advancing toward WorldSkills Lyon 2024.', 7),
  ('gold', false, 'Digital Construction', 'indiaskills', 'med23', 'medal', 'Anagha Pradeep', 1),
  ('bronze', false, 'Car Painting', 'indiaskills', 'med23', 'medal', 'Athul IS', 2),
  ('bronze', false, 'Shoe-Making', 'indiaskills', 'med23', 'medal', 'Mihal Shaduli &amp; Hridunanda', 3),
  ('bronze', false, 'Autonomous Mobile Robotics (Team)', 'indiaskills', 'med23', 'medal', 'Angelo Antu &amp; Afnan Yusuf', 4),
  ('medallion', false, 'Health and Social Care', 'indiaskills', 'med23', 'medal', 'Jitin J', 5),
  ('medallion', false, 'Electrical Installations', 'indiaskills', 'med23', 'medal', 'Abhinav P', 6),
  ('medallion', false, 'Graphic Design Technology', 'indiaskills', 'med23', 'medal', 'Abdul CK', 7),
  ('medallion', false, 'Automobile Technology', 'indiaskills', 'med23', 'medal', 'Philip NP', 8),
  ('medallion', false, 'Painting and Decorating', 'indiaskills', 'med23', 'medal', 'Nived K', 9),
  ('medallion', false, 'Industrial Design Technology', 'indiaskills', 'med23', 'medal', 'Cyril Mathew', 10),
  ('', false, 'State Skill Development Mission and convergence', 'about', 'what', 'accordion', '<p>As the State Skill Development Mission and State Skill Secretariat, KASE brings the skill initiatives of different departments under one umbrella and coordinates their delivery across the state. At district level, this work is carried out through KASE''s District Skill Development Centres (DSDCs).</p><p><a class="link-arrow" href="/dsdc">About our DSDCs <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></p>', 1),
  ('', false, 'Accreditation of training providers and courses', 'about', 'what', 'accordion', '<p>KASE accredits courses run by reputed skill training institutions, subject to adherence to accreditation conditions, through a high-level committee of experts. Accreditation helps institutions reach more learners, and the KASE mark tells the public that an institution upholds and sustains high standards.</p><p><a class="link-arrow" href="/partner">Enquire about accreditation <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></p>', 2),
  ('', false, 'Centres of Excellence', 'about', 'what', 'accordion', '<p>KASE sets up Centres of Excellence in various sectors. KASE provides the basic shell infrastructure, while training, certification and placement – including overseas placement – are delivered by the industrial partner to the standards laid down by KASE, with the curriculum and certification supervised by an independent academic council.</p><p><a class="link-arrow" href="/centres-of-excellence">See our Centres of Excellence <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></p>', 3),
  ('', false, 'National schemes: PMKVY, PMIS and apprenticeships', 'about', 'what', 'accordion', '<p>KASE implements national skilling and employability schemes in Keralam: the Pradhan Mantri Kaushal Vikas Yojana (PMKVY), the flagship short-term skilling scheme; the Prime Minister Internship Scheme (PMIS), which offers paid internships at leading companies; and apprenticeship training under the National Apprenticeship Promotion Scheme (NAPS).</p><p><a class="link-arrow" href="/pmkvy">PMKVY <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a> &nbsp; <a class="link-arrow" href="/pmis">PMIS <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></p>', 4),
  ('', false, 'International skilling and competitions', 'about', 'what', 'accordion', '<p>The Skill India International Centre (SIIC) at Angamaly, set up by KASE and MSDE, prepares youth with industry and language skills for ethical overseas employment. KASE also leads IndiaSkills competitions in Keralam, the pathway to WorldSkills.</p><p><a class="link-arrow" href="/skill-india-international-centre">Skill India International Centre <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a> &nbsp; <a class="link-arrow" href="/indiaskills">IndiaSkills <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></p>', 5),
  ('', false, 'Design education', 'about', 'what', 'accordion', '<p>The Kerala State Institute of Design (KSID), Kollam – established in 2008 with guidance from NID Ahmedabad – is a unit of KASE offering AICTE-approved, KTU-affiliated design education.</p><p><a class="link-arrow" href="/ksid">About KSID <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg></a></p>', 6),
  ('', false, 'About DSDCs', 'dsdc', 'about', 'text', '<p>District Skill Development Centres (DSDCs), functioning under the Kerala Academy for Skills Excellence (KASE), the State Skill Development Mission under the Department of Labour and Skills, Government of Keralam, serve as district-level hubs for coordinating and facilitating skill development activities.</p><p>Initially established as Kaushal Kendras in 2015, the centres were envisioned to extend quality skill training, career guidance and employment-related services to the public, particularly in rural areas. They have since evolved into decentralised implementation and coordination centres of KASE, functioning as one-stop platforms connecting students, job seekers, training institutions, Government departments and industries.</p>', 1),
  ('', false, '6', 'dsdc', 'glance', 'stat', 'District Skill Development Centres across Keralam', 1),
  ('', false, '2015', 'dsdc', 'glance', 'stat', 'First centres set up, as Kaushal Kendras', 2),
  ('', false, '5', 'dsdc', 'glance', 'stat', 'Key industry and institutional collaborations', 3),
  ('', false, 'Facilitating skill training programmes based on local industry requirements and emerging employment opportunities.', 'dsdc', 'activities', 'item', '', 1),
  ('', false, 'Mobilising youth and job seekers for various State and Central Government skill development schemes.', 'dsdc', 'activities', 'item', '', 2),
  ('', false, 'Coordinating with industries, training partners and educational institutions to facilitate industry-oriented training and placements.', 'dsdc', 'activities', 'item', '', 3),
  ('', false, 'Supporting district-level skill gap identification and preparation of District Skill Development Plans (DSDPs).', 'dsdc', 'activities', 'item', '', 4),
  ('', false, 'Organising awareness programmes, workshops and other skill development initiatives.', 'dsdc', 'activities', 'item', '', 5),
  ('', false, 'Industry partnerships', 'dsdc', 'partners', 'text', '<p>KASE facilitates industry partnerships and institutional collaborations through DSDCs to ensure that training programmes remain relevant to industry requirements and emerging employment opportunities. Some of the key collaborations include:</p>', 1),
  ('', false, 'Adani Skill Development Centre', 'dsdc', 'partners', 'partner', 'Port and logistics-related training, including Lasher and Warehouse Management programmes, through DSDC Thiruvananthapuram.', 2),
  ('', false, 'Ernst &amp; Young – Edunet Foundation', 'dsdc', 'partners', 'partner', 'Industry-oriented Full Stack Development training under the Next Generation Employability Programme for candidates with a Computer Science/IT background.', 3),
  ('', false, 'Schwing Stetter India', 'dsdc', 'partners', 'partner', 'Skill development in infrastructure equipment operations, through an MoU signed in July 2025.', 4),
  ('', false, 'NIELIT Calicut', 'dsdc', 'partners', 'partner', 'Digital literacy and computer education programmes through DSDCs.', 5),
  ('', false, 'SGBS Unnati Foundation', 'dsdc', 'partners', 'partner', 'The UNXT programme to improve English communication skills and employability.', 6),
  ('2015', false, 'Kollam', 'dsdc', 'network', 'centre', 'Chavara', 1),
  ('2015', false, 'Palakkad', 'dsdc', 'network', 'centre', 'Koottanad', 2),
  ('2015', false, 'Kozhikode', 'dsdc', 'network', 'centre', 'Palayam', 3),
  ('2022', false, 'Kasaragod', 'dsdc', 'network', 'centre', 'Kundamkuzhi', 4),
  ('2024', false, 'Thiruvananthapuram', 'dsdc', 'network', 'centre', 'Pappanamcode', 5),
  ('2024', false, 'Pathanamthitta', 'dsdc', 'network', 'centre', 'Konni', 6),
  ('', false, '', 'jobs', 'intro', 'text', '<p>Looking for a job, apprenticeship or overseas opportunity? Use the official portals below to search and apply. KASE does not collect job applications or registrations on this website – each link opens the portal of the department or agency concerned.</p>', 1),
  ('https://www.eemployment.kerala.gov.in', false, 'e-Employment Exchange, Keralam', 'jobs', 'portals', 'portal', 'Employment Department, Government of Keralam – register, renew and find vacancies notified through employment exchanges.', 1),
  ('https://www.ncs.gov.in', false, 'National Career Service (NCS)', 'jobs', 'portals', 'portal', 'Ministry of Labour &amp; Employment, Government of India – national portal for jobs, job fairs and career counselling.', 2),
  ('https://www.keralapsc.gov.in', false, 'Kerala Public Service Commission', 'jobs', 'portals', 'portal', 'Apply for Government of Keralam posts notified by the Kerala PSC.', 3),
  ('https://odepc.kerala.gov.in', false, 'ODEPC – overseas jobs', 'jobs', 'portals', 'portal', 'Overseas Development and Employment Promotion Consultants, the Government of Keralam''s overseas recruitment agency.', 4),
  ('https://www.apprenticeshipindia.gov.in', false, 'Apprenticeship India', 'jobs', 'portals', 'portal', 'Find and apply for apprenticeships with stipend under the National Apprenticeship Promotion Scheme (NAPS).', 5),
  ('', false, '', 'e-learning', 'intro', 'text', '<p>Learn online, at your own pace, through KASE''s e-learning partners. Each link takes you straight to the partner''s own learning portal – you do not need to register on the KASE website.</p>', 1),
  ('https://mylearn.oracle.com', false, 'Oracle MyLearn', 'e-learning', 'portals', 'portal', 'Oracle University''s digital learning platform, with courses and learning paths in cloud infrastructure, AI, data and other Oracle technologies.', 1),
  ('', false, 'Geeta Mittal Foundation', 'e-learning', 'portals', 'portal', 'Online learning programmes offered through the Geeta Mittal Foundation.', 2),
  ('', false, '', 'rti', 'intro', 'text', '<p>KASE publishes the information below under the Right to Information Act, 2005. To request information, write to the Public Information Officer; appeals go to the Appellate Authority.</p>', 1),
  ('https://rti.gov.in/rti-act.pdf', false, 'Right to Information Act, 2005', 'rti', 'docs', 'doc', 'Full text of the Act.', 1),
  ('', false, 'Proactive disclosures – Section 4(1)(b)', 'rti', 'docs', 'doc', 'Particulars of organisation, functions and duties, powers of officers, norms, rules and records held.', 2),
  ('/assets/docs/kase-moa.pdf', false, 'Memorandum of Association (MoA)', 'rti', 'docs', 'doc', 'Memorandum of Association of Kerala Academy for Skills Excellence – scanned copy (PDF, 8 pages, 3.3 MB).', 3),
  ('/assets/docs/kase-aoa.pdf', false, 'Articles of Association (AoA)', 'rti', 'docs', 'doc', 'Articles of Association of Kerala Academy for Skills Excellence, as amended at the Extraordinary General Meeting of 22 June 2016 – scanned copy (PDF, 13 pages, 5.4 MB).', 4),
  ('/reports', false, 'Annual reports', 'rti', 'docs', 'doc', 'KASE annual reports.', 5),
  ('/board', false, 'Board of Directors', 'rti', 'docs', 'doc', 'Composition of the Board.', 6),
  ('/team', false, 'Officers and staff', 'rti', 'docs', 'doc', 'Directory of KASE officers and staff.', 7);

insert into public.stat_items (page, section, value, suffix, label, note, sort) values
  ('pmkvy', 'glance', 29685, '*', 'Candidates trained in Keralam', '*Admissions to PMKVY 4.0 are still in progress, so this number will change.', 1),
  ('pmkvy', 'glance', 21649, '*', 'Candidates certified in Keralam', '*Trainings are ongoing, so certification numbers will also change.', 2),
  ('pmkvy', 'glance', 281, '', 'PMKVY Training Centres in Keralam', '146 + 135 centres that have conducted training under PMKVY 2.0, 3.0 and 4.0.', 3),
  ('pmkvy', 'allocation', 540, '', 'targets through IIIC', '', 4),
  ('pmkvy', 'allocation', 210, '', 'targets through ESPOiR', '', 5),
  ('pmkvy', 'allocation', 600, '', 'targets in the caregiving sector', '', 6);

insert into public.sector_stats (sector, candidates, districts, job_roles, sort) values
  ('Apparel', 5406, 'All districts', 'Tailoring, embroidery, sewing machine operation, garment production, quality checking', 1),
  ('Electronics & Hardware', 5305, 'All districts', 'Computer hardware, networking, mobile repair, DTH installation, electronic servicing', 2),
  ('Logistics', 2792, 'All districts', 'Warehouse operations, inventory management, documentation, booking and logistics support', 3),
  ('Tourism & Hospitality', 2529, 'Alappuzha, Ernakulam, Idukki, Kollam, Kottayam, Palakkad, Thiruvananthapuram, Thrissur', 'Front office operations, room attendant services, hospitality and tourism support roles', 4),
  ('Telecom', 2100, 'Alappuzha, Ernakulam, Kollam, Thiruvananthapuram', 'Customer care, telecom support, handset repair, in-store promotion', 5),
  ('IT-ITeS', 2043, 'Alappuzha, Ernakulam, Idukki, Kollam, Kottayam, Kozhikode, Palakkad, Pathanamthitta, Thiruvananthapuram, Thrissur', 'Data entry operations, CRM services, voice and non-voice process support', 6),
  ('Retail', 1710, 'Alappuzha, Ernakulam, Kannur, Kollam, Kozhikode, Malappuram, Palakkad, Pathanamthitta, Thiruvananthapuram, Thrissur', 'Retail sales, distributor sales, customer service, store operations', 7),
  ('BFSI', 1565, 'Alappuzha, Kannur, Kasaragod, Kollam, Kottayam, Kozhikode, Malappuram, Palakkad, Pathanamthitta, Thiruvananthapuram, Thrissur', 'Accounts, GST assistance, mutual fund services, debt recovery and financial services', 8),
  ('Healthcare', 1259, 'Ernakulam, Kannur, Kollam, Kozhikode, Thiruvananthapuram', 'General duty assistance, home healthcare, emergency medical support', 9),
  ('Capital Goods', 1189, 'Ernakulam, Kottayam, Kozhikode, Palakkad, Thrissur', 'Welding, fabrication, fitting, industrial assembly and manufacturing trades', 10),
  ('Agriculture', 842, 'Kannur, Kollam, Thiruvananthapuram, Thrissur', 'Organic farming, dairy entrepreneurship and agricultural support services', 11),
  ('Automotive', 568, 'Alappuzha, Ernakulam, Idukki, Kannur, Kasaragod, Kollam, Kozhikode, Thiruvananthapuram', 'Driving, automobile servicing, dealership support and customer relations', 12),
  ('Handicrafts & Carpet', 333, 'Pathanamthitta, Thrissur', 'Agarbatti manufacturing and packaging, handicraft production', 13),
  ('Infrastructure Equipment', 263, 'Ernakulam', 'Backhoe operation, crane operation, hydraulic and engine maintenance', 14),
  ('Plumbing', 237, 'Ernakulam, Kottayam', 'Plumbing installation and maintenance services', 15),
  ('Construction', 233, 'Kannur, Kollam, Palakkad', 'Masonry, construction support and building-related trades', 16),
  ('Iron & Steel', 188, 'Palakkad', 'Steel fabrication and allied industrial trades', 17),
  ('Gems & Jewellery', 179, 'Alappuzha, Pathanamthitta', 'Jewellery retail, CAD-based jewellery design and manufacturing', 18),
  ('Beauty & Wellness', 179, 'Thiruvananthapuram', 'Beauty therapy and wellness services', 19),
  ('Persons with Disability (PwD)', 150, 'Ernakulam', 'Inclusive skill training and employability-oriented job roles', 20),
  ('Food Processing', 120, 'Palakkad', 'Food production and processing operations', 21),
  ('Green Jobs', 102, 'Palakkad', 'Environment-friendly and sustainability-oriented occupations', 22),
  ('Rubber', 44, 'Kottayam', 'Rubber plantation and processing activities', 23);

insert into public.rti_officers (role, name, designation, phone, email, sort) values
  ('Public Information Officer', 'Shri. G. Dinesh Kumar IFS', 'Chief Operating Officer, KASE', '+91 471 2735949', 'coo@kase.in', 1),
  ('Appellate Authority', 'Dr. Sriram Venkitaraman IAS', 'Managing Director, KASE', '', 'md@kase.in', 2);

insert into public.social_links (label, badge, url, sort) values
  ('Facebook', 'facebook', 'https://www.facebook.com/share/1FGtr6LtLk/', 1),
  ('Instagram', 'instagram', 'https://www.instagram.com/kase.ssdm', 2),
  ('X', 'x', 'https://x.com/KASESSDM', 3),
  ('YouTube', 'youtube', 'https://youtube.com/@kase_ssdmkerala', 4),
  ('LinkedIn', 'linkedin', 'https://www.linkedin.com/company/kerala-academy-for-skills-excellence-kase/', 5);

insert into public.gallery_items (title, description, event_date, kind, media_url, thumb_url, alt, sort) values
  ('Letter of Intent (LoI) Exchanged Between KASE and Deutsche Bahn AG', 'KASE and Deutsche Bahn AG formalized their collaboration through the exchange of a Letter of Intent (LoI) to strengthen international skill development initiatives.', null, 'photo', '/assets/highlights/kase-deutsche-bahn-loi-signing.jpg', '', 'KASE and Deutsche Bahn AG representatives exchanging the signed Letter of Intent, with delegates from both sides', 1);

select setval(pg_get_serial_sequence('public.team_groups','id'), (select max(id) from public.team_groups));

commit;
