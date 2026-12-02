
        const menu = document.querySelector('.menu'),
         nav=document.querySelector('.links');
        menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'});
        nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
        const reviews=[
            {quote:'“Northstar brought clarity to a complicated challenge—and made the whole process feel genuinely exciting. The result is a brand that feels like us, only braver.”',name:'Maya Chen',role:'Founder, Better Earth',image:'photo-1580489944761-15a19d654956'},
            {quote:'“They listened, challenged our assumptions, and delivered a digital experience our customers love using. It felt like having a brilliant creative team right beside us.”',name:'Jordan Ellis',role:'CEO, Commonplace',image:'photo-1500648767791-00dcc994a43e'},
            {quote:'“Thoughtful from day one. The team helped us find our voice and turn it into a brand people instantly connect with. We couldn’t have asked for a better partner.”',name:'Amara Lewis',role:'Co-founder, Form & Function',image:'photo-1534528741775-53994a69daeb'}
        ];
        document.querySelectorAll('.dots button').forEach((button,index)=>
        button.addEventListener('click',()=>{const review=reviews[index];document.querySelector('#quote').textContent=review.quote;document.querySelector('#person-name').textContent=review.name;document.querySelector('#person-role').textContent=review.role;document.querySelector('#person-img').src=`https://images.unsplash.com/${review.image}?auto=format&fit=crop&w=100&q=80`;document.querySelectorAll('.dots button').forEach((dot,i)=>dot.classList.toggle('selected',i===index))}));
        document.querySelector('#contact-form').addEventListener('submit',event=>{event.preventDefault();document.querySelector('.message').textContent='Thanks for reaching out! Your note is ready to send.';event.currentTarget.reset()});
        document.querySelector('#year').textContent=new Date().getFullYear();
        const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)document.querySelectorAll('.links a').forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`))}),{rootMargin:'-35% 0px -55% 0px'});
        document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
