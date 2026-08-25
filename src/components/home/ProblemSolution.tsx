import { useState } from 'react';
import { Phone, Clock, MessageSquare } from 'lucide-react';
import { useNavigation } from '@/utils/useNavigation';
import { motion } from 'framer-motion';

interface FlipCardProps {
  icon: typeof Phone;
  title: string;
  description: string;
  solution: string;
  iconColor: string;
  gradientFrom: string;
  gradientTo: string;
}

function FlipCard({ icon: Icon, title, description, solution, iconColor, gradientFrom, gradientTo }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative h-[300px] w-full perspective-1000 cursor-pointer group"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d transition-transform duration-700"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] }}
      >
        {/* Front of card */}
        <div className="absolute inset-0 p-8 rounded-2xl backface-hidden overflow-hidden">
          {/* Gradient background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${gradientFrom} ${gradientTo} opacity-10`} />
          
          {/* Glass effect border */}
          <div className="absolute inset-0 border border-white/10 rounded-2xl backdrop-blur-sm" />
          
          {/* Content */}
          <div className="relative z-10 h-full flex flex-col items-center text-center">
            <div className={`w-16 h-16 ${iconColor} rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
              <Icon className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-bold tracking-tight mb-4">{title}</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 p-8 rounded-2xl backface-hidden rotate-y-180 overflow-hidden">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 to-blue-600/20 opacity-20" />
          
          {/* Glass effect border */}
          <div className="absolute inset-0 border border-emerald-500/20 rounded-2xl backdrop-blur-sm" />
          
          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-center">
            <div className="bg-emerald-500/10 rounded-xl p-6 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-4">
                <Phone className="w-5 h-5 text-emerald-400" />
                <h4 className="text-emerald-400 text-xl font-semibold">How AIOMATOR Helps</h4>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {solution}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProblemSolution() {
  const { goToAnalysis } = useNavigation();

  const cards: FlipCardProps[] = [
    {
      icon: Phone,
      title: "Missed Calls & Messages",
      description: "Your team is on job sites. Website inquiries pile up unanswered. Visitors leave without contacting you.",
      solution: "Your AI receptionist answers immediately, responds to questions about your services, and captures contact information automatically—24/7.",
      iconColor: "bg-red-500/20 text-red-500",
      gradientFrom: "from-red-500/20",
      gradientTo: "to-orange-500/20"
    },
    {
      icon: Clock,
      title: "After-Hours Inquiries",
      description: "Service calls come in evenings and weekends. By the time you respond, the customer has called a competitor.",
      solution: "Your AI receptionist works around the clock. Website visitors get answers immediately, any time, any day—no missed opportunities.",
      iconColor: "bg-blue-500/20 text-blue-500",
      gradientFrom: "from-blue-500/20",
      gradientTo: "to-purple-500/20"
    },
    {
      icon: MessageSquare,
      title: "Repetitive Questions",
      description: "Questions about your service area, pricing, emergency availability, and common problems repeat constantly.",
      solution: "Configure your AI with your company information once. It answers the same questions thousands of times without getting tired.",
      iconColor: "bg-amber-500/20 text-amber-500",
      gradientFrom: "from-amber-500/20",
      gradientTo: "to-red-500/20"
    }
  ];

  return (
    <section className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-32">
          <h2 className="text-6xl sm:text-7xl font-bold tracking-tight text-white mb-16">
            HVAC Companies Face a Real Problem
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {cards.map((card, index) => (
              <FlipCard key={index} {...card} />
            ))}
          </div>
        </div>

        {/* The AIOMATOR Solution */}
        <div className="text-center mb-32">
          <h2 className="text-6xl sm:text-7xl font-bold tracking-tight text-white mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 text-transparent bg-clip-text">
              Your Team Works on Jobs. Your AI Receptionist Works on Leads.
            </span>
          </h2>
          
          <div className="text-xl text-gray-300 max-w-3xl mx-auto mb-16 space-y-6">
            <p>AIOMATOR is built specifically for HVAC companies.</p>
            <ul className="list-none space-y-4">
              <li>– Answers common HVAC questions accurately</li>
              <li>– Understands service requests (cooling, heating, emergency, maintenance)</li>
              <li>– Qualifies leads by capturing contact info and service needs</li>
              <li>– Hands off to your team when human involvement is appropriate</li>
            </ul>
            <p className="text-blue-400 pt-4">Your team focuses on installations and repairs. Your AI receptionist focuses on leads.</p>
          </div>
        </div>

        {/* Why It Works */}
        <div>
          <h2 className="text-6xl sm:text-7xl font-bold tracking-tight text-white text-center mb-16">
            Why AIOMATOR Works for HVAC
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-10 rounded-2xl bg-gray-900/50 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
              <Phone className="w-14 h-14 text-blue-400 mb-6" />
              <h3 className="text-3xl font-bold tracking-tight mb-6">Always Available</h3>
              <p className="text-gray-300 text-lg">
                Your website never turns away a customer. Questions answered at 2 AM, on Sunday, during storms—whenever someone visits your site.
              </p>
            </div>

            <div className="p-10 rounded-2xl bg-gray-900/50 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
              <MessageSquare className="w-14 h-14 text-blue-400 mb-6" />
              <h3 className="text-3xl font-bold tracking-tight mb-6">Understands Your Business</h3>
              <p className="text-gray-300 text-lg">
                Configure your service area, typical response times, pricing approach, and common questions. Your AI learns your business.
              </p>
            </div>

            <div className="p-10 rounded-2xl bg-gray-900/50 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
              <Clock className="w-14 h-14 text-blue-400 mb-6" />
              <h3 className="text-3xl font-bold tracking-tight mb-6">Captures Real Leads</h3>
              <p className="text-gray-300 text-lg">
                Collects visitor contact information and their specific service request. Your team gets qualified leads, not random inquiries.
              </p>
            </div>

            <div className="p-10 rounded-2xl bg-gray-900/50 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
              <Phone className="w-14 h-14 text-blue-400 mb-6" />
              <h3 className="text-3xl font-bold tracking-tight mb-6">Works Alongside Your Team</h3>
              <p className="text-gray-300 text-lg">
                Not a replacement. Your AI handles first contact. Your team handles the work. Better lead flow, same business model.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
