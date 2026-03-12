class Node{
constructor(val){
this.val=val
this.left=null
this.right=null
this.height=1
}
}

class AVL{

height(n){
return n ? n.height : 0
}

getBalance(n){
return n ? this.height(n.left)-this.height(n.right) : 0
}

rightRotate(y){

let x=y.left
let T2=x.right

x.right=y
y.left=T2

y.height=1+Math.max(this.height(y.left),this.height(y.right))
x.height=1+Math.max(this.height(x.left),this.height(x.right))

return x
}

leftRotate(x){

let y=x.right
let T2=y.left

y.left=x
x.right=T2

x.height=1+Math.max(this.height(x.left),this.height(x.right))
y.height=1+Math.max(this.height(y.left),this.height(y.right))

return y
}

insert(node,key){

if(node==null) return new Node(key)

if(key<node.val)
node.left=this.insert(node.left,key)
else
node.right=this.insert(node.right,key)

node.height=1+Math.max(this.height(node.left),this.height(node.right))

let balance=this.getBalance(node)

if(balance>1 && key<node.left.val)
return this.rightRotate(node)

if(balance<-1 && key>node.right.val)
return this.leftRotate(node)

if(balance>1 && key>node.left.val){
node.left=this.leftRotate(node.left)
return this.rightRotate(node)
}

if(balance<-1 && key<node.right.val){
node.right=this.rightRotate(node.right)
return this.leftRotate(node)
}

return node
}

}

let tree=new AVL()
let root=null

function insertNumber(){

let val=parseInt(document.getElementById("numInput").value)

if(isNaN(val)) return

root=tree.insert(root,val)

drawTree()

document.getElementById("numInput").value=""
}

function resetTree(){
root=null
drawTree()
}

function drawTree(){

let svg=document.getElementById("tree")
svg.innerHTML=""

drawNode(root,600,70,280)
}

function drawNode(node,x,y,offset){

if(node==null) return

let svg=document.getElementById("tree")

if(node.left){
drawLine(x,y,x-offset,y+100)
drawNode(node.left,x-offset,y+100,offset/2)
}

if(node.right){
drawLine(x,y,x+offset,y+100)
drawNode(node.right,x+offset,y+100,offset/2)
}

let circle=document.createElementNS("http://www.w3.org/2000/svg","circle")
circle.setAttribute("cx",x)
circle.setAttribute("cy",y)
circle.setAttribute("r",25)
circle.setAttribute("fill","#22c55e")

svg.appendChild(circle)

let text=document.createElementNS("http://www.w3.org/2000/svg","text")
text.setAttribute("x",x)
text.setAttribute("y",y+5)
text.setAttribute("text-anchor","middle")
text.setAttribute("font-size","15")
text.setAttribute("fill","white")
text.textContent=node.val

svg.appendChild(text)

}

function drawLine(x1,y1,x2,y2){

let svg=document.getElementById("tree")

let line=document.createElementNS("http://www.w3.org/2000/svg","line")

line.setAttribute("x1",x1)
line.setAttribute("y1",y1+25)
line.setAttribute("x2",x2)
line.setAttribute("y2",y2-25)

line.setAttribute("stroke","#555")
line.setAttribute("stroke-width","2")

svg.appendChild(line)

}
