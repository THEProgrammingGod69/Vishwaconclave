"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SpeakerCard } from './ui/SpeakerCard';
import { ChevronDown } from 'lucide-react';
import { Footer } from "./GlobalFooter";

interface Speaker {
  id: string;
  name: string;
  title: string;
  imageUrl: string;
}

const domains = [
  { key: 'All', label: 'All' },
  { key: 'Artistry', label: 'Artistry' },
  { key: 'Business', label: 'Business' },
  { key: 'Defence', label: 'Defence' },
  { key: 'Governance', label: 'Governance' },
  { key: 'Geopolitics', label: 'Geopolitics' },
  { key: 'Healthcare', label: 'Healthcare' },
  { key: 'Innovation', label: 'Innovation' },
  { key: 'Justice', label: 'Justice' },
  { key: 'Motivation', label: 'Motivation' },
  { key: 'Sports', label: 'Sports' },
];

const speakers: Record<string, Speaker[]> = {
  "All": [
    { id: "8", name: "Nitin Gadkari", title: "Union Minister, Road Transport & Highways", imageUrl: "/speakers/VC_Nitin Gadkari.jpeg" },
    { id: "3", name: "Mrunal Thakur", title: "Actress", imageUrl: "/speakers/VC_Mrunal Thakur.jpg" },
    { id: "5", name: "Subodh Bhave", title: "Actor", imageUrl: "/speakers/VC_Subodh Bhave.jpg" },
    { id: "1", name: "Gashmeer Mahajani", title: "Actor", imageUrl: "/speakers/VC_GIRISH.png" },
    { id: "2", name: "Priyanshu Punyawali", title: "Actor", imageUrl: "/speakers/VC_Priyanshu Punyawali.avif" },
    { id: "6", name: "Bela Shende", title: "Singer", imageUrl: "/speakers/VC_Bela Shende.avif" },
    { id: "4", name: "Mrinal Kulkarni", title: "Actress", imageUrl: "/speakers/VC_Mrinal Kulkarni.webp" },
    { id: "7", name: "Satyajit Bhatkal", title: "Film-maker", imageUrl: "/speakers/VC_Satyajit Bhatkal.jpeg" },
    { id: "9", name: "Devendra Fadnavis", title: "CM of Maharashtra", imageUrl: "/speakers/VC_Devendra Fadnavis.jpg" },
    { id: "10", name: "Shweta Shalini", title: "Advisor to CM Maharashtra", imageUrl: "/speakers/VC_Shweta Shalini.png" },
    { id: "42", name: "Abhijit Chavda", title: "Geopolitical Analyst", imageUrl: "/speakers/VC_Abhijit_Chavda.png" },
    { id: "43", name: "Swapnil Bandodkar", title: "Singer", imageUrl: "/speakers/VC_Swapnil_Bandodkar.png" },
    { id: "44", name: "Ruhi Rajan", title: "Former Managing Director at Accenture", imageUrl: "/speakers/VC_Ruhi_Rajan.png" },
    { id: "11", name: "Ranjit Rae", title: "Ambassador – India-Nepal", imageUrl: "/speakers/VC_Ranjit Rae.jpg" },
    { id: "12", name: "T.C.A. Raghavan", title: "Ambassador – India-Pakistan", imageUrl: "/speakers/VC_T.C.A Raghavan.jpg" },
    { id: "13", name: "Ronen Sen", title: "Ambassador – India-USA", imageUrl: "/speakers/VC_Ronen Sen.jpg" },
    { id: "14", name: "Smita Purshottam", title: "MEA Director", imageUrl: "/speakers/VC_Smita Purushottam.jpg" },
    { id: "15", name: "Vijay Nambiar", title: "Former Indian Diplomat", imageUrl: "/speakers/VC_Vijay Nambiar.jpg" },
    { id: "16", name: "Sudhir Devare", title: "Director General", imageUrl: "/speakers/VC_sudhir devare.jpg" },
    { id: "17", name: "Amb. Rajiv Dogra", title: "Diplomat", imageUrl: "/speakers/VCAmb. Rajiv Dogra.avif" },
    { id: "18", name: "Lt. Gen. Vinod Bhatia", title: "DGMO", imageUrl: "/speakers/VC_Lt. Gen Vinod Bhatia.jpg" },
    { id: "19", name: "Vice Admiral Girish Luthra", title: "", imageUrl: "/speakers/VC_Vice Admiral Girish Luthra.jpg" },
    { id: "20", name: "Vice Admiral Raman Puri", title: "", imageUrl: "/speakers/VC_Vice Admiral Raman Puri.jpg" },
    { id: "21", name: "Kamal Jit Singh", title: "Commander-in-Chief", imageUrl: "/speakers/VC_Kamal jit Singh.jpeg" },
    { id: "22", name: "Shokin Chauhan", title: "Gurkha Officer", imageUrl: "/speakers/VC_Shokin Chauhan.jpeg" },
    { id: "23", name: "Lt. Gen. Satish Dua", title: "Commander", imageUrl: "/speakers/VC_Lt. Gen. Satish Dua.jpg" },
    { id: "24", name: "Anil Khosla", title: "Air Marshal", imageUrl: "/speakers/VC_Anil Khosla.jpg" },
    { id: "25", name: "Air Marshal Anil Chopra", title: "", imageUrl: "/speakers/Air Marshal Anil Chopra.jpg" },
    { id: "26", name: "Bhushan Gokhale", title: "Air Marshal", imageUrl: "/speakers/VC_Bhushan Gokhale.webp" },
    { id: "27", name: "D. B. Shekatkar", title: "War Veteran", imageUrl: "/speakers/VC_D.B.Shekatkar.jpg" },
    { id: "28", name: "Aditi Mutatkar", title: "Badminton Athlete", imageUrl: "/speakers/VC_Aditi Mutatkar.jpeg" },
    { id: "29", name: "Shruti Kotwal", title: "Ice Skater", imageUrl: "/speakers/VC_Shruti Kotwal.jpg" },
    { id: "30", name: "Simon Taufel", title: "Cricket Umpire", imageUrl: "/speakers/VC_Simon Taufel.jpeg" },
    { id: "31", name: "Pramod Kumar", title: "MD, Barclays", imageUrl: "/speakers/VC_Pramod Kumar.webp" },
    { id: "32", name: "Mohan Savarkar", title: "VP, Tata Motors", imageUrl: "/speakers/VC_Mohan Savarkar.jpeg" },
    { id: "33", name: "Parag Satpute", title: "Director, Bridgestone", imageUrl: "/speakers/VC_Parag Satpute.jpg" },
    { id: "34", name: "Hanmantrao Gaikwad", title: "Founder, Bharat Vikas Group", imageUrl: "/speakers/VC_Hanmantrao Gaikwad.webp" },
    { id: "45", name: "Sanjay Katkar", title: "Co-Founder, Quick Heal", imageUrl: "/speakers/VC_Sanjay Katkar.jpeg" },
    { id: "46", name: "Dr. Ajai Chowdhry", title: "Co-Founder, HCL", imageUrl: "/speakers/VC_Dr. Ajai Chowdhry.jpg" },
    { id: "47", name: "Utpal Chakraborty", title: "Head of AI, YES Bank", imageUrl: "/speakers/VC_Utpal Chakraborty.png" },
    { id: "35", name: "Inna Braverman", title: "Co-Founder, Eco-Wave Power", imageUrl: "/speakers/VC_Inna Braverman.jpg" },
    { id: "37", name: "Kiran Khalap", title: "Co-Founder, chlorophyll", imageUrl: "/speakers/VC_Kiran Khalap.webp" },
    { id: "36", name: "Kirti Bihade", title: "Founder, DatasmithAI", imageUrl: "/speakers/VC_Kirti Bihade.jpeg" },
    { id: "38", name: "Abhijit Iyer Mitra", title: "Geopolitical Expert", imageUrl: "/speakers/VC_Abhijit Iyer Mitra.webp" },
    { id: "40", name: "Medha Bhaskaran", title: "Historian", imageUrl: "/speakers/VC_Medha Bhaskaran.jpg" },
    { id: "39", name: "Disha Ahluwalia", title: "Archaeologist", imageUrl: "/speakers/VCDisha Ahluwalia.jpg" },
    { id: "44", name: "C. P. Ramanarayan", title: "Scientist, DRDO", imageUrl: "/speakers/VC_C. P. Ramanarayan.jpg" },
    { id: "48", name: "Dr. Gaurav Pradhan", title: "Data Scientist", imageUrl: "/speakers/VC_Dr. Gaurav Pradhan.jpg" },
    { id: "43", name: "Ujjwal Nikam", title: "Advocate", imageUrl: "/speakers/VC_UjjwalNikam.JPG" },
    { id: "42", name: "Abha Singh", title: "Justiceyer", imageUrl: "/speakers/VC_Abha Singh.jpg" },
    { id: "50", name: "Rakesh Godhwani", title: "Anchor / Speaker", imageUrl: "/speakers/VC_Rakesh Godhwani.jpg" },
    { id: "49", name: "Dr. Kamini Rao", title: "Gynecologist, Padma Shri", imageUrl: "/speakers/VC_Dr. Kamini Rao.webp" },
    { id: "41", name: "Raga Olga D'Silvia", title: "LGBTQ Speaker", imageUrl: "/speakers/VC_RagaOlgaDSilvia.jpg" },
  ],
  "Artistry": [
    { id: "1", name: "Gashmeer Mahajani", title: "Actor", imageUrl: "/speakers/VC_GIRISH.png" },
    { id: "2", name: "Priyanshu Punyawali", title: "Actor", imageUrl: "/speakers/VC_Priyanshu Punyawali.avif" },
    { id: "3", name: "Mrunal Thakur", title: "Actress", imageUrl: "/speakers/VC_Mrunal Thakur.jpg" },
    { id: "4", name: "Mrinal Kulkarni", title: "Actress", imageUrl: "/speakers/VC_Mrinal Kulkarni.webp" },
    { id: "5", name: "Subodh Bhave", title: "Actor", imageUrl: "/speakers/VC_Subodh Bhave.jpg" },
    { id: "43", name: "Swapnil Bandodkar", title: "Singer", imageUrl: "/speakers/VC_Swapnil_Bandodkar.png" },
    { id: "6", name: "Bela Shende", title: "Singer", imageUrl: "/speakers/VC_Bela Shende.avif" },
    { id: "7", name: "Satyajit Bhatkal", title: "Film-maker", imageUrl: "/speakers/VC_Satyajit Bhatkal.jpeg" },

  ],
  "Governance": [
    { id: "8", name: "Nitin Gadkari", title: "Union Minister, Road Transport & Highways", imageUrl: "/speakers/VC_Nitin Gadkari.jpeg" },
    { id: "9", name: "Devendra Fadnavis", title: "CM of Maharashtra", imageUrl: "/speakers/VC_Devendra Fadnavis.jpg" },
    { id: "10", name: "Shweta Shalini", title: "Advisor to CM Maharashtra", imageUrl: "/speakers/VC_Shweta Shalini.png" },
    { id: "11", name: "Ranjit Rae", title: "Ambassador – India-Nepal", imageUrl: "/speakers/VC_Ranjit Rae.jpg" },
    { id: "12", name: "T.C.A. Raghavan", title: "Ambassador – India-Pakistan", imageUrl: "/speakers/VC_T.C.A Raghavan.jpg" },
    { id: "13", name: "Ronen Sen", title: "Ambassador – India-USA", imageUrl: "/speakers/VC_Ronen Sen.jpg" },
    { id: "14", name: "Smita Purshottam", title: "MEA Director", imageUrl: "/speakers/VC_Smita Purushottam.jpg" },
    { id: "15", name: "Vijay Nambiar", title: "Former Indian Diplomat", imageUrl: "/speakers/VC_Vijay Nambiar.jpg" },
    { id: "16", name: "Sudhir Devare", title: "Director General", imageUrl: "/speakers/VC_sudhir devare.jpg" },
    { id: "17", name: "Amb. Rajiv Dogra", title: "Diplomat", imageUrl: "/speakers/VCAmb. Rajiv Dogra.avif" },
  ],
  "Defence": [
    { id: "18", name: "Lt. Gen. Vinod Bhatia", title: "DGMO", imageUrl: "/speakers/VC_Lt. Gen Vinod Bhatia.jpg" },
    { id: "19", name: "Vice Admiral Girish Luthra", title: "", imageUrl: "/speakers/VC_Vice Admiral Girish Luthra.jpg" },
    { id: "20", name: "Vice Admiral Raman Puri", title: "", imageUrl: "/speakers/VC_Vice Admiral Raman Puri.jpg" },
    { id: "21", name: "Kamal Jit Singh", title: "Commander-in-Chief", imageUrl: "/speakers/VC_Kamal jit Singh.jpeg" },
    { id: "22", name: "Shokin Chauhan", title: "Gurkha Officer", imageUrl: "/speakers/VC_Shokin Chauhan.jpeg" },
    { id: "23", name: "Lt. Gen. Satish Dua", title: "Commander", imageUrl: "/speakers/VC_Lt. Gen. Satish Dua.jpg" },
    { id: "24", name: "Anil Khosla", title: "Air Marshal", imageUrl: "/speakers/VC_Anil Khosla.jpg" },
    { id: "25", name: "Air Marshal Anil Chopra", title: "", imageUrl: "/speakers/Air Marshal Anil Chopra.jpg" },
    { id: "26", name: "Bhushan Gokhale", title: "Air Marshal", imageUrl: "/speakers/VC_Bhushan Gokhale.webp" },
    { id: "27", name: "D. B. Shekatkar", title: "War Veteran", imageUrl: "/speakers/VC_D.B.Shekatkar.jpg" },
  ],
  "Sports": [
    { id: "28", name: "Aditi Mutatkar", title: "Badminton Athlete", imageUrl: "/speakers/VC_Aditi Mutatkar.jpeg" },
    { id: "29", name: "Shruti Kotwal", title: "Ice Skater", imageUrl: "/speakers/VC_Shruti Kotwal.jpg" },
    { id: "30", name: "Simon Taufel", title: "Cricket Umpire", imageUrl: "/speakers/VC_Simon Taufel.jpeg" },
  ],
  "Business": [
    { id: "31", name: "Pramod Kumar", title: "MD, Barclays", imageUrl: "/speakers/VC_Pramod Kumar.webp" },
    { id: "44", name: "Ruhi Rajan", title: "Former Managing Director at Accenture", imageUrl: "/speakers/VC_Ruhi_Rajan.png" },
    { id: "32", name: "Mohan Savarkar", title: "VP, Tata Motors", imageUrl: "/speakers/VC_Mohan Savarkar.jpeg" },
    { id: "33", name: "Parag Satpute", title: "Director, Bridgestone", imageUrl: "/speakers/VC_Parag Satpute.jpg" },
    { id: "34", name: "Hanmantrao Gaikwad", title: "Founder, Bharat Vikas Group", imageUrl: "/speakers/VC_Hanmantrao Gaikwad.webp" },
    { id: "35", name: "Inna Braverman", title: "Co-Founder, Eco-Wave Power", imageUrl: "/speakers/VC_Inna Braverman.jpg" },
    { id: "36", name: "Kirti Bihade", title: "Founder, DatasmithAI", imageUrl: "/speakers/VC_Kirti Bihade.jpeg" },
    { id: "37", name: "Kiran Khalap", title: "Co-Founder, chlorophyll", imageUrl: "/speakers/VC_Kiran Khalap.webp" },
  ],
  "Geopolitics": [
    { id: "42", name: "Abhijit Chavda", title: "Geopolitical Analyst", imageUrl: "/speakers/VC_Abhijit_Chavda.png" },
    { id: "38", name: "Abhijit Iyer Mitra", title: "Geopolitical Expert", imageUrl: "/speakers/VC_Abhijit Iyer Mitra.webp" },
    { id: "39", name: "Disha Ahluwalia", title: "Archaeologist", imageUrl: "/speakers/VCDisha Ahluwalia.jpg" },
    { id: "40", name: "Medha Bhaskaran", title: "Historian", imageUrl: "/speakers/VC_Medha Bhaskaran.jpg" },
    { id: "41", name: "Raga Olga D'Silvia", title: "LGBTQ Speaker", imageUrl: "/speakers/VC_RagaOlgaDSilvia.jpg" },
  ],
  "Justice": [
    { id: "42", name: "Abha Singh", title: "Justiceyer", imageUrl: "/speakers/VC_Abha Singh.jpg" },
    { id: "43", name: "Ujjwal Nikam", title: "Advocate", imageUrl: "/speakers/VC_UjjwalNikam.JPG" },
  ],
  "Innovation": [
    { id: "44", name: "C. P. Ramanarayan", title: "Scientist, DRDO", imageUrl: "/speakers/VC_C. P. Ramanarayan.jpg" },
    { id: "45", name: "Sanjay Katkar", title: "Co-Founder, Quick Heal", imageUrl: "/speakers/VC_Sanjay Katkar.jpeg" },
    { id: "46", name: "Dr. Ajai Chowdhry", title: "Co-Founder, HCL", imageUrl: "/speakers/VC_Dr. Ajai Chowdhry.jpg" },
    { id: "47", name: "Utpal Chakraborty", title: "Head of AI, YES Bank", imageUrl: "/speakers/VC_Utpal Chakraborty.png" },
    { id: "48", name: "Dr. Gaurav Pradhan", title: "Data Scientist", imageUrl: "/speakers/VC_Dr. Gaurav Pradhan.jpg" },
  ],
  "Healthcare": [
    { id: "49", name: "Dr. Kamini Rao", title: "Gynecologist, Padma Shri", imageUrl: "/speakers/VC_Dr. Kamini Rao.webp" },
  ],
  "Motivation": [
    { id: "50", name: "Rakesh Godhwani", title: "Anchor / Speaker", imageUrl: "/speakers/VC_Rakesh Godhwani.jpg" },
  ],
};


interface WhyVcSectionProps {
  isVisible: boolean;
}

export function WhyVcSection({ isVisible }: WhyVcSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currentSpeakers = speakers[selectedDomain] || [];

  const handleDomainSelect = (domain: string) => {
    setSelectedDomain(domain);
    setIsDropdownOpen(false);
  };

  const selectedDomainLabel = domains.find(d => d.key === selectedDomain)?.label || 'All';

  return (
    <div
      className="absolute inset-0 w-full h-screen bg-[#0a0a0a] pointer-events-none"
      style={{
        opacity: isVisible ? 1 : 0,
        visibility: isVisible ? 'visible' : 'hidden'
      }}
      onClick={() => setIsDropdownOpen(false)}
    >
      {/* Fixed Dropdown Button */}
      <div className="fixed left-1/2 transform -translate-x-1/2 md:top-20 md:bottom-auto bottom-4 z-[100] pointer-events-auto">
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsDropdownOpen(!isDropdownOpen);
            }}
            className="flex items-center space-x-2 backdrop-blur-xl bg-black/30 border-2 border-[#ffd700]/50 text-[#ffd700] px-6 py-3 rounded-full font-bold hover:bg-[#7b2cbf]/30 hover:border-[#ffd700] transition-all duration-300 shadow-2xl"
            style={{
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 215, 0, 0.1)'
            }}
          >
            <span>{selectedDomainLabel}</span>
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''
                }`}
            />
          </button>

          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 md:top-full md:bottom-auto md:mt-3 md:mb-0 backdrop-blur-xl bg-black/20 border border-white/10 rounded-2xl shadow-2xl min-w-[240px] overflow-hidden"
                style={{
                  backdropFilter: 'blur(20px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                  background: 'rgba(0, 0, 0, 0.3)',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.05)'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-2 space-y-1">
                  {domains.map((domain, index) => (
                    <motion.button
                      key={domain.key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.2 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDomainSelect(domain.key);
                      }}
                      className={`w-full text-left px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${selectedDomain === domain.key
                          ? 'bg-gradient-to-r from-[#7b2cbf]/80 to-[#9d4edd]/80 text-[#ffd700] shadow-lg backdrop-blur-sm'
                          : 'text-white/80 hover:bg-white/10 hover:text-[#ffd700] hover:backdrop-blur-sm'
                        }`}
                    >
                      {domain.label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Content Section */}
      <div className="h-full overflow-y-auto p-8 pt-20 pb-20 pointer-events-auto">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDomain}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {currentSpeakers.map((speaker, index) => (
                <motion.div
                  key={speaker.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                    ease: 'easeOut'
                  }}
                  className="min-h-[400px]"
                >
                  <SpeakerCard
                    name={speaker.name}
                    title={speaker.title}
                    imageUrl={speaker.imageUrl}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Append Footer Natively Inside the Scroll Container */}
        <div className="w-full pointer-events-auto mt-20">
          <Footer />
        </div>
      </div>
    </div>
  );
}
