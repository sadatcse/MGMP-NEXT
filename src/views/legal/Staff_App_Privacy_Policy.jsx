"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../../../lib/variants';
import {
  FaDatabase, FaMobileAlt, FaBullseye, FaUsers, FaLock, FaHistory,
  FaUserCheck, FaChild, FaSyncAlt, FaEnvelope, FaGlobe, FaPhone, FaMapMarkerAlt,
} from 'react-icons/fa';

// Privacy policy for the "Multigym Staff" Android app (com.multigym.staff).
// Served at /privacy.html (not linked from the footer). Same design as /legal/appprivacypolicy.

const LAST_UPDATED = '13 December 2026';

const sections = [
  {
    icon: FaDatabase,
    title: '1. Information We Handle',
    intro: 'Most of this information already exists in our HR system because you work for us. The app shows it to you and lets you add to it.',
    list: [
      { label: 'Account and sign-in', text: "Your work email address and password. The password is sent securely to our server and is never stored on your phone. After you sign in, a session token is kept in your phone's encrypted secure storage." },
      { label: 'Profile and employment details', text: 'Name, employee ID, photo, mobile number, email, present and permanent address, emergency contact, blood group, national ID (NID) number, branch, designation, reporting manager, joining date, duty time, attendance device ID and career history.' },
      { label: 'Attendance and roster', text: 'Your check-in and check-out times recorded by our attendance system, late arrivals, early leave, overtime, HR corrections and duty schedules.' },
      { label: 'Leave', text: 'Leave balances and applications, including dates, reason, handover details and any documents or photos you attach, plus remarks from approvers.' },
      { label: 'Payroll', text: 'Your finalized monthly payslips, including earnings and deductions.' },
      { label: 'Tasks and maintenance', text: 'Tasks assigned to you, your progress updates, and photos or PDFs you upload as proof. It also covers maintenance requests you create for gym assets and the asset barcodes you scan.' },
      { label: 'Messages', text: 'Chat messages you send to and receive from colleagues, and whether they have been seen.' },
      { label: 'Notices and letters', text: 'Notices and HR letters addressed to you, and when you open or acknowledge them.' },
      { label: 'Device information', text: 'A push notification token for your phone, so we can send you HR alerts.' },
    ],
    note: 'The app does not collect your location, contacts, call logs, SMS, browsing history or advertising ID. It contains no advertising and no third-party analytics or tracking.',
  },
  {
    icon: FaMobileAlt,
    title: '2. Device Permissions',
    list: [
      { label: 'Camera', text: 'Used only when you choose to scan an asset barcode sticker or take a photo to attach. Camera images are not recorded or uploaded unless you attach a photo yourself.' },
      { label: 'Photos and files', text: 'Used only when you pick a photo or PDF to attach to a leave application, task or maintenance request.' },
      { label: 'Notifications', text: 'Used to alert you about HR letters, reply deadlines, approvals, notices and reminders. You can turn them off at any time in your phone settings.' },
    ],
  },
  {
    icon: FaBullseye,
    title: '3. Why We Use This Information',
    list: [
      { text: 'To run normal HR work: attendance, rosters, leave, payroll, tasks, asset maintenance and internal communication.' },
      { text: 'To let managers, HR and directors review and approve requests that need their action.' },
      { text: 'To send you work-related notifications.' },
      { text: 'To keep the app and your account secure and to fix problems.' },
    ],
    note: 'We do not sell your information and we do not use it for advertising.',
  },
  {
    icon: FaUsers,
    title: '4. Who Can See It',
    list: [
      { label: 'Inside Multigym', text: 'Authorized HR staff, administrators, directors and your reporting managers, as far as their role requires. Colleagues can see your name and basic directory details for chat, and they see the messages you send them.' },
      { label: 'Service providers', text: 'Our servers are hosted by DigitalOcean, and push notifications are delivered through Expo and Google Firebase Cloud Messaging. These providers process data only to provide their service to us.' },
      { label: 'Legal reasons', text: 'We may disclose information if the law requires it, or to protect the rights and safety of our staff and business.' },
    ],
  },
  {
    icon: FaLock,
    title: '5. Security',
    content: "All data travels between the app and our server over encrypted HTTPS connections. Your session token is kept in your phone's encrypted secure storage, and passwords are stored on our server only in hashed form. Access to HR data is limited by role. No system is completely secure, but we take reasonable steps to protect your information.",
  },
  {
    icon: FaHistory,
    title: '6. How Long We Keep It',
    content: 'We keep your information for as long as you work for us. After that, we keep it only as long as employment, tax and other laws require. When you sign out, the session token and push token are removed from your phone.',
  },
  {
    icon: FaUserCheck,
    title: '7. Your Choices and Rights',
    list: [
      { text: 'You can view most of your own information in the app at any time.' },
      { text: 'You can ask HR to correct information that is wrong.' },
      { text: 'You can ask for a copy of your information. You can also ask for your account or data to be deleted, as far as the law allows us to delete employment records. To do this, contact us using the details below.' },
      { text: 'You can stop notifications or camera access in your phone settings at any time. Some features may then not work.' },
    ],
  },
  {
    icon: FaChild,
    title: '8. Children',
    content: 'The app is for adult employees only. We do not knowingly collect information from anyone under 18.',
  },
  {
    icon: FaSyncAlt,
    title: '9. Changes to This Policy',
    content: 'We may update this policy when the app changes. The date at the top shows when it was last changed. If we make important changes, we will tell you in the app or through a notice.',
  },
];

const contacts = [
  { icon: FaEnvelope, text: 'info@multigympremium.com', sub: 'Email HR', href: 'mailto:info@multigympremium.com' },
  { icon: FaGlobe, text: 'multigympremium.com', sub: 'Website', href: 'https://www.multigympremium.com' },
  { icon: FaPhone, text: '+880 1313-197435', sub: 'Direct Line', href: 'tel:+8801313197435' },
];

const StaffAppPrivacyPolicy = () => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white pt-20 pb-20 overflow-hidden relative">
      {/* Background Decorative Element */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-red-600/5 blur-[120px] rounded-full -z-10"></div>

      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          variants={fadeIn('down', 0.2)}
          initial="hidden"
          animate="show"
          className="text-center mb-16"
        >
          <p className="text-red-600 font-black uppercase tracking-[0.4em] text-xs mb-4">Multigym Staff App</p>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Privacy <span className="text-custom-yellow">Policy</span></h1>
          <div className="w-20 h-1.5 bg-red-600 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">
            Android app <span className="text-custom-yellow normal-case tracking-normal font-mono">com.multigym.staff</span>
            <span className="mx-3 text-gray-600">•</span>
            Last updated: {LAST_UPDATED}
          </p>
        </motion.div>

        {/* Content Body */}
        <motion.div
          variants={fadeIn('up', 0.4)}
          initial="hidden"
          animate="show"
          className="space-y-12"
        >
          {/* Intro Card */}
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Multigym Staff is the employee app of Multigym (&ldquo;we&rdquo;, &ldquo;us&rdquo;). It lets our employees view their attendance, duty roster, leave, tasks, notices, payslips, HR letters and assigned assets, and talk to colleagues. This policy explains what information the app handles, why, and the choices you have.
            </p>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-widest border-t border-white/5 pt-6 leading-relaxed">
              The app is only for people employed by Multigym. You can sign in only with an account that our HR department has created for you. It is not meant for the general public or for children.
            </p>
          </div>

          {/* Detailed Sections */}
          <div className="grid grid-cols-1 gap-10">
            {sections.map((section) => (
              <div key={section.title} className="group bg-white/5 border border-white/5 p-8 md:p-12 rounded-[2.5rem] hover:bg-white/10 transition-all duration-500">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-600 transition-all duration-500 group-hover:bg-red-600 group-hover:text-white shrink-0 shadow-lg">
                    <section.icon size={24} />
                  </div>
                  <h2 className="text-2xl font-black uppercase tracking-tight text-white group-hover:text-custom-yellow transition-colors">
                    {section.title}
                  </h2>
                </div>

                {section.intro && (
                  <p className="text-gray-300 text-base leading-relaxed mb-6">{section.intro}</p>
                )}

                {section.content && (
                  <p className="text-gray-400 text-lg font-medium leading-relaxed italic border-l-2 border-red-600/30 pl-6">
                    {section.content}
                  </p>
                )}

                {section.list && (
                  <ul className="space-y-4">
                    {section.list.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-400 text-base leading-relaxed">
                        <div className="w-1.5 h-1.5 bg-custom-yellow rounded-full mt-2.5 shrink-0"></div>
                        <span>
                          {item.label && <strong className="text-white font-bold">{item.label}: </strong>}
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.note && (
                  <p className="mt-8 text-gray-300 text-base font-medium leading-relaxed italic border-l-2 border-red-600/30 pl-6">
                    {section.note}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Contact Grid */}
          <div className="bg-gradient-to-br from-[#111] to-[#000] border border-white/10 p-12 md:p-20 rounded-[4rem] shadow-2xl text-center space-y-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-red-600/5 mix-blend-overlay pointer-events-none"></div>
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">10. Contact <span className="text-red-600">Us</span></h2>
              <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
                For questions about this policy or your data, contact Multigym HR.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {contacts.map((item) => (
                <a key={item.sub} href={item.href} className="flex flex-col items-center gap-4 group/contact">
                  <item.icon className="text-custom-yellow text-3xl" />
                  <div>
                    <p className="text-white font-black text-sm uppercase tracking-tighter line-clamp-1 group-hover/contact:text-custom-yellow transition-colors">{item.text}</p>
                    <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">{item.sub}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex items-start justify-center gap-3 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-10">
              <FaMapMarkerAlt className="text-custom-yellow mt-1 shrink-0" />
              <span>24/1, 24/2 (3rd &amp; 4th Floor), Ring Road, Shia Masjid Mor, Mohammadpur, Dhaka 1207, Bangladesh</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StaffAppPrivacyPolicy;
