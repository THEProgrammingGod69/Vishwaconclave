import { Card, CardContent } from "@/components/ui/card"
import { Star, Calendar, Users } from "lucide-react"

const pastSpeakers = [
  {
    name: "Priyanshu Painyuli",
    title: "Indian Actor",
    image: "/images/PP.png",
    description: "Priyanshu Painyuli is an Indian actor who appears in Hindi films. He has his breakout role in Bhavesh Joshi Superhero, after which he appeared in the American action film Extraction. He has also starred in the crime drama series Mirzapur.",
  },
  {
    name: "Nitin Gadkari",
    title: "Minister of Road Transport and Highways of India",
    image: "/images/NG.jpeg",
    description: "Nitin Jairam Gadkari is an Indian politician who serves as the 40th Minister of Road Transport & Highways in the Government of India since 2014",
  },
  {
    name: "Girish Luthra",
    title: "Indian Navy officer",
    image: "/images/GL.png",
    description: "Vice Admiral Girish Luthra, PVSM, AVSM, VSM, ADC is a retired officer of Indian Navy who served as Flag Officer Commanding-in-Chief, Western Naval Command from 1 June 2016 to 30 January 2019.",
  },
]

const pastEvents = [
  {
    title: "VC 2023: Future of Technology",
    date: "March 2023",
    attendees: "500+",
    image: "/tech-conference-with-students-and-speakers-on-stag.png",
  },
  {
    title: "VC 2022: Innovation Summit",
    date: "March 2022",
    attendees: "400+",
    image: "/innovation-summit-with-diverse-speakers-and-audien.png",
  },
  {
    title: "VC 2021: Digital Transformation",
    date: "March 2021",
    attendees: "350+",
    image: "/digital-transformation-conference-with-virtual-and.png",
  },
]

export function WhyVCSection() {
  return (
    <section id="why-vc" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Why <span className="text-primary">Vishwaconclave?</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Join a community that has hosted industry leaders and created lasting impact
          </p>
        </div>

        {/* Past Speakers */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-foreground mb-8 text-center">
            Distinguished <span className="text-primary">Speakers</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {pastSpeakers.map((speaker, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary transition-all duration-300 transform hover:scale-105"
              >
                <CardContent className="p-6 text-center">
                  <img
                    src={speaker.image || "/placeholder.svg"}
                    alt={speaker.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h4 className="font-semibold text-card-foreground text-lg mb-2">{speaker.name}</h4>
                  <p className="text-primary font-medium mb-3">{speaker.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{speaker.description}</p>
                  
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div>
          <h3 className="text-3xl font-bold text-foreground mb-8 text-center">
            Past <span className="text-primary">Events</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {pastEvents.map((event, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary transition-all duration-300 overflow-hidden"
              >
                <div className="relative">
                  <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-48 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <h4 className="font-semibold text-card-foreground text-lg mb-3">{event.title}</h4>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-primary" />
                      {event.date}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2 text-primary" />
                      {event.attendees} attendees
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
