import { Card, CardContent } from "@/components/ui/card"
import { Users, Lightbulb, Target } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-24 md:scroll-mt-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            About <span className="text-primary">Vishwaconclave</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Vishwa Conclave is a student centric, multidisciplinary committee that brings together experts from
              diverse fields.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Through its two flagship annual events, VishwaForum and VishwaConclave, it offers students a platform for
              learning, inspiration, and exploration.
            </p>

            {/* Feature Cards */}
            <div className="grid sm:grid-cols-3 gap-4 mt-8">
              <Card className="bg-card border-border hover:border-primary transition-colors duration-300">
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-card-foreground mb-2">Community</h3>
                  <p className="text-sm text-muted-foreground">Building connections across disciplines</p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:border-primary transition-colors duration-300">
                <CardContent className="p-6 text-center">
                  <Lightbulb className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-card-foreground mb-2">Innovation</h3>
                  <p className="text-sm text-muted-foreground">Fostering creative thinking and solutions</p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:border-primary transition-colors duration-300">
                <CardContent className="p-6 text-center">
                  <Target className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold text-card-foreground mb-2">Impact</h3>
                  <p className="text-sm text-muted-foreground">Creating meaningful change together</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/images/VC_team.jpg"
              alt="Students collaborating"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            <div className="absolute inset-0 bg-primary/10 rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
