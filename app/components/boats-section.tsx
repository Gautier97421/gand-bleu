import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const boats = [
  {
    id: 1,
    name: "Azur Explorer",
    description: "Yacht de luxe pour 12 personnes, parfait pour les excursions d'une journée.",
    image: "/placeholder.svg?height=300&width=400",
    capacity: "12 personnes",
    type: "Yacht de luxe",
  },
  {
    id: 2,
    name: "Mistral Aventure",
    description: "Catamaran spacieux idéal pour les familles et groupes d'amis.",
    image: "/placeholder.svg?height=300&width=400",
    capacity: "20 personnes",
    type: "Catamaran",
  },
  {
    id: 3,
    name: "Neptune's Dream",
    description: "Voilier traditionnel pour une expérience authentique en mer.",
    image: "/placeholder.svg?height=300&width=400",
    capacity: "8 personnes",
    type: "Voilier",
  },
]

export default function BoatsSection() {
  return (
    <section id="boats" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-4">Nos Bateaux</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Découvrez notre flotte de bateaux d'exception pour des moments inoubliables en mer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {boats.map((boat) => (
            <Card key={boat.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={boat.image || "/placeholder.svg"}
                  alt={boat.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800">{boat.name}</CardTitle>
                <CardDescription className="text-slate-600">
                  {boat.type} • {boat.capacity}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-4">{boat.description}</p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Voir plus</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
