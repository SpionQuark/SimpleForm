/*  Usage:
 *   
 *  <simple-contact>{{ schema | tojson }}</simple-contact>
 */

customElements.define(
    "simple-contact",
    class SimpleContact extends HTMLElement {
        connectedCallback() {
            const schema = JSON.parse(this.textContent.trim());

            this.textContent = "";

            const form = document.createElement("form");
            form.method = "POST";
            form.action = schema.endpoint;
            form.style.overflowX = "hidden";
            form.style.display = "flex";
            form.style.flexDirection = "column";
            form.style.maxWidth = "80%";
            form.style.gap = "0.5rem";
            this.append(form)

            const csrf = document.createElement("input");
            csrf.hidden = true;
            csrf.tabIndex = -1;
            csrf.value = schema.csrf;
            csrf.name = "csrf-token";
            csrf.autocomplete = false;
            csrf.ariaHidden = true;
            form.appendChild(csrf);

            const user = document.createElement("input");
            user.type = schema.user_type;
            user.name = "user";
            form.appendChild(user);

            if(schema.reason){
                const reason = document.createElement("select");
                var _i = 0;
                for(const r of schema.reason){
                    const _reason = document.createElement("option");
                    if(_i == 0){
                        _reason.selected = true;
                    }
                    _reason.textContent = r.text;
                    _reason.value = r.value;
                    reason.appendChild(_reason);
                    _i++;
                }
                reason.name = "reason";
                form.appendChild(reason);
            }
            if (schema.stamp){
                const stamp = document.createElement("input");
                stamp.type = "number";
                stamp.value = Date.now();
                stamp.hidden = true;
                stamp.tabIndex = -1;
                stamp.autocomplete = false;
                stamp.ariaHidden = true;
                stamp.name = "stamp";
                form.appendChild(stamp);
            }

            if (schema.honey){
                const ids = ["_name", "_message", "_reason"]
                for(let i = 0; i < 3; i++){
                    const _f = document.createElement("input");
                    _f.type = "text";
                    _f.tabIndex = -1;
                    _f.id = ids[i];
                    _f.style.position = "absolute";
                    _f.style.left = "-100rem";
                    _f.autocomplete = false;
                    _f.ariaHidden = true;
                    _f.name = ids[i];
                    form.appendChild(_f);
                }
            }

            const msg = document.createElement("input");
            msg.type = "text";
            if (schema.msg){
                msg.placeholder = schema.msg.placeholder || "Enter your message";
                msg.maxLength = schema.msg.maxLength || 400;
                msg.minLength = schema.msg.minLength || 100;
            }
            msg.name = "msg";
            msg.style.height = "4rem";
            form.appendChild(msg);
        }
    }
)