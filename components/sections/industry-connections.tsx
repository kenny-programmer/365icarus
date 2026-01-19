export function IndustryConnectionsSection() {
  const connections = [
    { id: 1, label: 'Connection 1' },
    { id: 2, label: 'Connection 2' },
    { id: 3, label: 'Connection 3' },
    { id: 4, label: 'Connection 4' },
  ]

  return (
    <section className="w-full py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">INDUSTRY CONNECTIONS</h2>
          <p className="text-foreground/60">We engage with the world's top companies</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {connections.map((connection) => (
            <div
              key={connection.id}
              className="relative h-[300px] rounded-lg overflow-hidden group cursor-pointer bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border-2 border-dashed border-slate-600"
            >
              <div className="text-center">
                <div className="text-5xl text-slate-500 mb-3">📷</div>
                <p className="text-slate-400 font-medium">{connection.label}</p>
                <p className="text-slate-500 text-sm mt-2">Image Placeholder</p>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
