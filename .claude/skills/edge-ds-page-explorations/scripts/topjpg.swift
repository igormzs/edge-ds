import AppKit
let a = CommandLine.arguments
let img = NSImage(contentsOfFile: a[1])!
var r = NSRect.zero
let cg = img.cgImage(forProposedRect: &r, context: nil, hints: nil)!
let top = Int(a[3])!
let c = cg.cropping(to: CGRect(x: 0, y: top, width: cg.width, height: cg.height - top))!
let rep = NSBitmapImageRep(cgImage: c)
try! rep.representation(using: .jpeg, properties: [.compressionFactor: 0.8])!.write(to: URL(fileURLWithPath: a[2]))
print(cg.width, cg.height - top)
