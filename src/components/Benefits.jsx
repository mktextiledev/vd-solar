import { Coins, Headset, Landmark, Wrench } from 'lucide-react';

const BENEFITS = [
  { icon: Coins, line1: 'Save on', line2: 'Electricity Bills' },
  { icon: Landmark, line1: 'Government', line2: 'Subsidy Assistance' },
  { icon: Wrench, line1: 'Expert', line2: 'Installation' },
  { icon: Headset, line1: 'Reliable', line2: 'Support' },
];

function Benefits() {
  return (
    <section className="benefits-section" aria-label="Key Benefits">
      <div className="container">
        <div className="benefits-strip">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.line2} className="benefit-item">
                <Icon
                  className="benefit-icon"
                  size={30}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span className="benefit-title">
                  {item.line1}
                  <br />
                  {item.line2}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
