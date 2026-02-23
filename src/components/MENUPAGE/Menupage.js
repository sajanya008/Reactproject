import React from 'react'
import PIC3 from '../pimages/PIC3.jpg';
import b1 from '../pimages/b1.jpg';
import b2 from '../pimages/b2.jpg';
import b3 from '../pimages/b3.jpg';
import b4 from '../pimages/b4.jpg';
import './Menupage.css';


export default function Menupage() {
  return (
    <div>
      
        <div style={{ position: 'relative' }}>
              <img
                src={PIC3}
                alt="Hero"
                className="img-fluid"
                style={{ height: '400px', width: '100%', objectFit: 'cover' }}
              />
      
      <h1
        className="position-absolute top-50 start-50 fw-bold translate-middle"
        style={{
        fontFamily: 'Nunito, sans-serif',
        fontWeight: 700,
        fontSize: "50px",
        color: "white",
    }}
     >
    Food Menu

   </h1>
            </div>
      
 <div className="container py-5 text-center mt-2">
              
              
<h1 style={{
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "15px",
  color: "#f37627",
  fontFamily: "'Lobster', cursive",
  fontSize: "25px"
}}>
  
  <span style={{
    width: "50px",
    height: "2px",
    backgroundColor: "#f37627",
    display: "inline-block"
  }}></span>

  Food Menu

  <span style={{
    width: "50px",
    height: "2px",
    backgroundColor: "#f37627",
    display: "inline-block"
  }}></span>

</h1>
              <h1  className="fw-bold mb-4" style={{fontFamily: 'Nunito, sans-serif',fontWeight: 700,
        fontSize: "50px",}}>Most Popular Items</h1>
            
             
            <ul className="nav nav-tabs justify-content-center border-0 mb-5" id="menuTabs" role="tablist" >
              <li className="nav-item" role="presentation">
                <a className="nav-link active fw-semibold  border-0" 
                   id="breakfast-tab" data-bs-toggle="tab" href="#breakfast" role="tab" >
                  ☕ Popular Breakfast
                </a>
              </li>
              <li className="nav-item" role="presentation">
                <a className="nav-link fw-semibold text-warning border-0" 
                   id="lunch-tab" data-bs-toggle="tab" href="#lunch" role="tab">
                  🍔 Special Lunch
                </a>
              </li>
              <li className="nav-item" role="presentation">
                <a className="nav-link fw-semibold text-warning border-0" 
                   id="dinner-tab" data-bs-toggle="tab" href="#dinner" role="tab">
                  🍽️ Lovely Dinner
                </a>
              </li>
            </ul>
            
              {/* <!-- Tab Content --> */}
              <div className="tab-content text-start">
            
                {/* <!-- 🥞 Breakfast --> */}
                <div className="tab-pane fade show active" id="breakfast" role="tabpanel">
                  <div class="row g-4">
                    {/* <!-- Left Column --> */}
                    <div className="col-md-6">
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                        <img src={b1} className="rounded me-3" style={{width:70,height:70}} alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Chicken Burger</h5>
                          <p className="text-muted fst-italic mb-0 small">Ipsum ipsum clita erat amet dolor justo diam</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$115</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                        <img src={b4} className="rounded me-3"  style={{width:70,height:70}} alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className="fw-bold" style={{color:"#f37627"}}>$100</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                        <img src={b4} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className="fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
            
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                        <img src={b2} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Pancake Delight</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with honey & berries</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$95</h6>
                      </div>
                    </div>
            
                    {/* <!-- Right Column --> */}
                    <div className="col-md-6">
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                        <img src={b3} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Omelette Supreme</h5>
                          <p className="text-muted fst-italic mb-0 small">With veggies and cheese</p>
                        </div>
                        <h6 className=" fw-bold" style={{color:"#f37627"}}>$110</h6>
                      </div>
            
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                    <img src={b2} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">French Toast</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with syrup & butter</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                      <img src={b4} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                      <img src={b2} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className="fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                    </div>
                  </div>
                </div>
            
                {/* <!-- 🍔 Lunch --> */}
                <div className="tab-pane fade" id="lunch" role="tabpanel">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                      <img src={b1} style={{width:70,height:70}}className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Grilled Sandwich</h5>
                          <p className="text-muted fst-italic mb-0 small">Hot sandwich with fries</p>
                        </div>
                        <h6 className="fw-bold" style={{color:"#f37627"}}>$100</h6>
                      </div>
            
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                    <img src={b2} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Veg Pizza</h5>
                          <p className="text-muted fst-italic mb-0 small">Loaded with cheese and veggies</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$120</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                       <img src={b4} style={{width:70,height:70}}className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className="fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                        <img src={b4} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className="fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                    </div>
            
                    <div className="col-md-6">
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                      <img src={b3} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Pasta Alfredo</h5>
                          <p className="text-muted fst-italic mb-0 small">Creamy Italian delight</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$130</h6>
                      </div>
            
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                       <img src={b4} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Tandoori Roti Set</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with spicy curry</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$140</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                       <img src={b2} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                       <img src={b4} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                    </div>
                  </div>
                </div>
            {/* 
                <!-- 🍽️ Dinner --> */}
                <div className="tab-pane fade" id="dinner" role="tabpanel">
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                   <img src={b1} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Grilled Salmon</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with mashed potatoes</p>
                        </div>
                        <h6 className="fw-bold"  style={{color:"#f37627"}}>$140</h6>
                      </div>
            
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                      <img src={b2} style={{width:70 ,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Beef Steak</h5>
                          <p className="text-muted fst-italic mb-0 small">With garlic butter and herbs</p>
                        </div>
                        <h6 className="fw-bold"  style={{color:"#f37627"}}>$180</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                        <img src={b4} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                      <img src={b4} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className="fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                    </div>
            
                    <div className="col-md-6">
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                      <img src={b3} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Pasta Alfredo</h5>
                          <p className="text-muted fst-italic mb-0 small">Creamy sauce with grilled chicken</p>
                        </div>
                        <h6 className="fw-bold"  style={{color:"#f37627"}}>$120</h6>
                      </div>
            
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                     <img src={b4} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 classNam=" fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                        <img src={b3} style={{width:70,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                      
                      <div className="d-flex align-items-center border-bottom pb-2 mb-3">
                   <img src={b4} style={{width:70 ,height:70}} className="rounded me-3" alt=""></img>
                        <div className="flex-grow-1">
                          <h5 className="fw-bold mb-1">Vegetable Curry</h5>
                          <p className="text-muted fst-italic mb-0 small">Served with steamed rice</p>
                        </div>
                        <h6 className=" fw-bold"  style={{color:"#f37627"}}>$100</h6>
                      </div>
                    </div>
      
                  </div>
                </div>
      
              </div>
            </div>
    </div>
  )
}
